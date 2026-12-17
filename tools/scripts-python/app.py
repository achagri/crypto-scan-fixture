import hashlib

import jwt
from cryptography.hazmat.primitives import hashes
from cryptography.hazmat.primitives.asymmetric import padding, rsa
from cryptography.hazmat.primitives.ciphers import Cipher, algorithms, modes


def encrypt(key: bytes, iv: bytes, data: bytes) -> bytes:
    encryptor = Cipher(algorithms.AES(key), modes.CBC(iv)).encryptor()
    return encryptor.update(data) + encryptor.finalize()


def new_key():
    return rsa.generate_private_key(public_exponent=65537, key_size=2048)


def sign(key, data: bytes) -> bytes:
    return key.sign(data, padding.PKCS1v15(), hashes.SHA256())


def token(secret: str) -> str:
    return jwt.encode({"sub": "script"}, secret, algorithm="HS256")


def legacy_fingerprint(data: bytes) -> str:
    return hashlib.md5(data).hexdigest()
