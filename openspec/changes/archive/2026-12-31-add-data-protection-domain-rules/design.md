# Design: Privacy engineering domain rules

## Context

Module discovery walks valid manifests and derives canonical IDs from their category and path. The generic GUI uses the manifest's `guiAssets`, displays files as text, and calls the existing link and unlink operations. No GUI source change is planned unless a focused test reveals a specific contract gap.

## Content design

Seven lifecycle rules cover privacy ownership and design, inventories and minimization, classification and identifiability, retention and deletion, third parties and rights requests, breach readiness, and governance. Two static examples use only synthetic values. The source list separates binding legal text from regulator guidance, voluntary frameworks, contractual duties, and engineering practice.

The module remains project-agnostic. It does not select a lawful basis, architecture, provider, jurisdiction, retention duration, response deadline, transfer mechanism, or incident-response plan. Legal applicability is conditional on facts and current law.

## Manifest and discovery

The folder path is the sole canonical ID: `domain-rules/data-protection`. The manifest name is `privacy-engineering`, which differs from the existing `data-protection-standards` name. `files` declares every module file once. `guiAssets` declares the README, rules, source list, and examples, never either manifest. Package inclusion follows the root package's existing `augment-extensions/` inventory.

## Verification

Focused Jest coverage will check identity separation, metadata parity, file inventory, local links, sources, character count, topics, safe examples, CLI commands, generic GUI browsing and link lifecycle, and cancellation. The installed-package verifier will require the new canonical ID and exercise packaged manifests and assets through its existing generic checks. Existing generic manifest tests remain responsible for malformed, unsafe, or missing-file rejection contracts.

## Source policy

Legal and regulatory claims are attributed to official primary sources. Guidance and standards are labeled by authority and status. The source list records the date checked and cautions that current applicability and interpretation require qualified review.
