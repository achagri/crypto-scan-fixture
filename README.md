# crypto-scan-fixture

A small made-up monorepo for testing the Arcrix code collector. Nothing here is
meant to run or be installed. The lockfiles are written by hand and hold only
what a scanner reads.

## What the dependency analyzer should report

| Folder | File | Expected crypto libraries |
|---|---|---|
| `services/api-node` | `package-lock.json` | `@noble/hashes` 1.4.0, `bcrypt` 5.1.1, `jsonwebtoken` 9.0.2 |
| `services/payments-java` | `pom.xml` | `bcprov-jdk18on` 1.78.1, `nimbus-jose-jwt` 9.40 |
| `services/worker-go` | `go.mod` | `golang.org/x/crypto` v0.31.0, `github.com/golang-jwt/jwt/v5` v5.2.1 |
| `tools/scripts-python` | `requirements.txt` | `cryptography` 42.0.8, `pyjwt` 2.8.0 |

Not on the list, so not reported: `express`, `jws`, `ms`, `guava`, `uuid`, `requests`, `jquery`.

## Known gaps this repository exercises

| Case | Where | Today |
|---|---|---|
| Maven dependency with no version | `spring-security-crypto` in `pom.xml` | dropped, one error per repository |
| Ranged line | `pynacl>=1.5,<2` in `requirements.txt` | no finding and no note |
| Manifest with no lockfile | `web/legacy/package.json` (`crypto-js`) | reported as an unread manifest only |

## For the call-site analyzer (not built yet)

Each service has one source file with crypto calls: literal algorithms (AES-CBC,
AES-GCM, ChaCha20-Poly1305, RSA 2048, HS256, bcrypt, Argon2), weak ones (MD5,
SHA-1, DES-ECB) and one configured by a variable (`Vault.configured`).
