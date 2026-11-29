#include <condition_variable>
#include <exception>
#include <iostream>
#include <mutex>
#include <stdexcept>
#include <thread>

namespace {
struct JoinThread {
    std::thread& worker;
    ~JoinThread() { if (worker.joinable()) worker.join(); }
};

struct RequestStop {
    std::mutex& mutex;
    std::condition_variable& changed;
    bool& stopping;
    ~RequestStop() {
        {
            const std::lock_guard<std::mutex> lock(mutex);
            stopping = true;
        }
        changed.notify_all();
    }
};
} // namespace

int main() {
    try {
        std::mutex mutex;
        std::condition_variable changed;
        bool ready = false;
        bool done = false;
        bool stopping = false;
        int input = 0;
        int result = 0;
        std::exception_ptr failure;
        std::thread worker;
        {
            // Reverse destruction requests shutdown before joining on every exit.
            JoinThread join{worker};
            RequestStop stop{mutex, changed, stopping};
            worker = std::thread([&] {
                std::unique_lock<std::mutex> lock(mutex);
                changed.wait(lock, [&] { return ready || stopping; });
                if (!ready) return;
                try {
                    if (input < 0 || input > 1000) throw std::invalid_argument("input");
                    result = input * 2;
                } catch (...) {
                    failure = std::current_exception();
                }
                done = true;
                lock.unlock();
                changed.notify_one();
            });
            {
                const std::lock_guard<std::mutex> lock(mutex);
                input = 21;
                ready = true;
            }
            changed.notify_one();
            std::unique_lock<std::mutex> lock(mutex);
            changed.wait(lock, [&] { return done; });
        }
        if (failure) std::rethrow_exception(failure);
        if (result != 42 || worker.joinable()) throw std::runtime_error("worker result or join");
        std::cout << "result=" << result << " joined=1\n";
        return 0;
    } catch (const std::exception& error) {
        std::cerr << error.what() << '\n';
        return 1;
    }
}
