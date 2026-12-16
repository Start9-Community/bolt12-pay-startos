# Build with BOLT12_PAY_APP_IMAGE set to the tested multiarch tag@sha256 index.
ARG BOLT12_PAY_APP_IMAGE=alex71btc/bolt12-pay:0.4.5.1@sha256:1e2810c8951b25f24fa0f9e1211d294789df7578a3c977cb84ce7ee56d7b01b9
FROM ${BOLT12_PAY_APP_IMAGE}

COPY --chmod=755 assets/docker_entrypoint.sh /usr/local/bin/docker_entrypoint.sh
COPY --chmod=755 assets/start.sh /usr/local/bin/start.sh
COPY assets/startos_config.py /app/startos_config.py

ENTRYPOINT ["/usr/local/bin/docker_entrypoint.sh"]
CMD []
