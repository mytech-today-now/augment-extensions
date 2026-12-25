# Row Policy Test Plan

Run policy tests against an isolated local database or disposable test project. Do not use production users or data. Confirm the local target before resetting or applying migrations.

| Case | Expected result |
|---|---|
| User A selects a note owned by A | The row is visible |
| User A selects a note owned by B | No row is visible |
| User A inserts a note with owner A | The row is accepted |
| User A inserts a note with owner B | The row is rejected |
| User A changes ownership from A to B | The row is rejected |
| User A deletes a note owned by B | No row is deleted |
| Anonymous role reads the protected table | Access is denied unless explicitly granted |
| Trusted service operation is exercised | Its elevated path is tested separately and narrowly |

Test table grants and RLS policies together. Include positive and negative cases for each operation, missing identity, malformed input, tenant boundaries, and any custom JWT claims. Tests that pass as a privileged database owner do not prove end-user policy behavior.

The database testing guide documents pgTAP and the supported local test workflow. Match the commands to the installed CLI version and run only against the disposable local target.
