def call(Map request = [:]) {
    def target = request.target
    def revision = request.revision

    if (!(target in ['preview', 'staging'])) {
        error('target must be preview or staging')
    }

    if (!(revision instanceof String) || !(revision ==~ /[0-9a-f]{7,40}/)) {
        error('revision must be a hexadecimal source identifier')
    }

    return [target: target, revision: revision.toLowerCase()]
}
