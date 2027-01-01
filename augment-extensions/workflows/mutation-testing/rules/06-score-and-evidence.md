# 06. Interpret the Score and Evidence

Report the score produced by the selected tool together with its documented numerator, denominator, formula, and raw category counts. State how exclusions, equivalent mutants, timeouts, invalid mutations, uncovered code, and inconclusive outcomes affect that denominator for this tool and version. If the tool offers more than one score, identify which one you report and why.

Do not present a universal passing threshold. A score measures the selected suite's response to the selected generated mutants in the selected scope under the recorded conditions. It does not prove correctness, measure all defects, establish every test's strength, or guarantee production quality. A high score can coexist with missing requirements or weak assertions. A low score can include irrelevant or equivalent mutants and does not by itself show that every survivor is a defect.

Mutation testing and code coverage answer different questions. Coverage can show which code was reached; mutation outcomes can show whether tests detect selected changes to reached behavior. Neither replaces requirements review, test-oracle review, other test types, or project-specific quality evidence.

Keep the raw counts and exclusions visible so another reviewer can understand the score. Do not hide outcomes, change the denominator without documentation, or select only easy-to-kill mutants to improve the reported number.
