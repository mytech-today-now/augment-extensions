# 02. Establish a Trustworthy Baseline

Run the relevant, unmodified tests before generating mutations. Confirm that the selected suite passes against the original source. Record known failures, skips, unavailable checks, and environmental limitations rather than silently treating them as passing.

Use a repeatable revision and environment. Record the source revision, runtime and relevant dependencies, test selection, configuration, and data setup. Stabilize random seeds, clocks, external responses, and other nondeterministic inputs when practical and permitted by the project.

If the baseline fails, is incomplete, or cannot be repeated, diagnose that condition first. Separate a pre-existing test failure from a mutant outcome. Do not interpret mutation results from a broken or unrepeatable baseline as a valid assessment of test effectiveness. If the run must proceed for investigation, label the evidence limited and keep it separate from a trustworthy score.
