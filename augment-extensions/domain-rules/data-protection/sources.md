# Official Sources

Checked on 2026-12-31. These references support the topics listed below. A source's authority and applicability depend on its issuing body, jurisdiction, scope, and the consuming project's facts. Recheck primary sources before making a legal, standards, contract, or implementation decision.

## Privacy principles, design, and risk

- [Regulation (EU) 2016/679, General Data Protection Regulation (GDPR)](https://eur-lex.europa.eu/eli/reg/2016/679/oj/eng/), EUR-Lex, official legal text. Articles 5 and 25 cover processing principles and data protection by design and by default; Articles 24 and 35 address controller responsibility and impact assessment within the Regulation's scope. Articles 12 and 15-22 address information and data-subject rights. This is binding EU law where applicable, not a universal rule for every project.
- [NIST Privacy Framework, Version 1.0](https://csrc.nist.gov/pubs/cswp/10/nist-privacy-framework-version-10/final), National Institute of Standards and Technology, published 2020-01-16. Voluntary, risk-based privacy engineering framework. It is not a law and does not select a jurisdiction or certify a project.
- [Data protection impact assessments](https://ico.org.uk/for-organisations/uk-gdpr-guidance-and-resources/accountability-and-governance/guide-to-accountability-and-governance/data-protection-impact-assessments/), UK Information Commissioner's Office (ICO), regulator guidance on identifying and minimizing privacy risks. The page stated that it was under review following the Data (Use and Access) Act when checked on 2026-12-31. Recheck before relying on it.

## Identification and de-identification

- [Anonymisation: how do we ensure anonymisation is effective?](https://ico.org.uk/for-organisations/uk-gdpr-guidance-and-resources/data-sharing/anonymisation/how-do-we-ensure-anonymisation-is-effective/), UK ICO guidance. Discusses assessing identification and linkability risk, testing transformations, and revisiting risk as data and available information change. It is guidance for its legal context, not a universal legal test.
- [Pseudonymisation](https://ico.org.uk/for-organisations/uk-gdpr-guidance-and-resources/data-sharing/anonymisation/pseudonymisation/), UK ICO guidance. Covers additional information, separation, reversal risk, and the need to consider how the data may be linked. Do not generalize the legal classification beyond its jurisdiction.

## Retention and deletion

- [Regulation (EU) 2016/679](https://eur-lex.europa.eu/eli/reg/2016/679/oj/eng/), Articles 5(1)(e), 17, and 30. Covers storage limitation, erasure rights with conditions and exceptions, and records of processing where those provisions apply.
- [NIST SP 800-88 Revision 2, Guidelines for Media Sanitization](https://csrc.nist.gov/pubs/sp/800/88/r2/final), NIST, published 2025-09-26. Guidance for establishing a media-sanitization program based on information sensitivity. It concerns media sanitization and does not specify a universal application-level deletion method or retention period.

## Processors and international transfers

- [Regulation (EU) 2016/679](https://eur-lex.europa.eu/eli/reg/2016/679/oj/eng/), Articles 28 and 44-49. Covers processors and specified international-transfer conditions within the GDPR's scope. The applicable legal role and transfer analysis depend on the processing facts and current law.
- [Rules on international data transfers](https://commission.europa.eu/law/law-topic/data-protection/international-dimension-data-protection/rules-international-data-transfers_en), European Commission. Describes the EU transfer framework and mechanisms. It is EU-specific guidance and does not establish that a storage location or remote-access event is legally a transfer under every jurisdiction.
- [Standard contractual clauses](https://commission.europa.eu/law/law-topic/data-protection/international-dimension-data-protection/standard-contractual-clauses-scc_en), European Commission. Describes EU clauses for relevant transfer and controller-processor contexts. The clauses are one framework-specific tool, not a default for unrelated jurisdictions or every transfer.

## Incident readiness

- [Regulation (EU) 2016/679](https://eur-lex.europa.eu/eli/reg/2016/679/oj/eng/), Articles 32-34. Covers security of processing and specified personal-data-breach documentation and notification duties within the GDPR's scope. Assess the triggering facts, applicable role, exceptions, and current law; do not use any one deadline as a universal incident target.
- [NIST SP 800-61 Revision 3, Incident Response Recommendations and Considerations for Cybersecurity Risk Management](https://csrc.nist.gov/pubs/sp/800/61/r3/final), NIST, published 2025-04-03. Current NIST incident-response recommendations aligned with CSF 2.0. It is a cybersecurity framework publication, not a privacy incident plan or legal notification rule.

## How to interpret these sources

- **Law**: binding legal text only when its jurisdictional and factual scope applies. The GDPR citations above do not decide whether it applies to a consuming project.
- **Standards and frameworks**: NIST publications and similar standards may be voluntary, contractually required, or incorporated into policy. Their status must be checked for the project.
- **Regulator guidance**: explains an authority's guidance in its jurisdiction and can change. It is not a substitute for the underlying law or qualified advice.
- **Contracts and policy**: can create duties for the parties or organization. Review the actual terms, scope, flow-downs, and approved internal policy.
- **Engineering practice**: recommendations in this module help structure decisions. They do not independently create a legal duty or establish compliance.
