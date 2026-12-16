# Updating BOLT12 Pay

1. Find the stable release at [lndk-pay Releases](https://github.com/Alex71btc/lndk-pay/releases). The Docker tag uses the release number without the leading `v`.
2. Check the tag in [alex71btc/bolt12-pay](https://hub.docker.com/r/alex71btc/bolt12-pay/tags). Replace `<version>` with that tag:

   ```sh
   curl -fsSL 'https://hub.docker.com/v2/repositories/alex71btc/bolt12-pay/tags/<version>' \
     | jq '{digest, platforms: [.images[] | select(.os == "linux") | .architecture]}'
   ```

   Confirm `amd64` and `arm64` are present. Use the top-level index `digest`, not an individual architecture's digest.
3. Update the `FROM` in [`Dockerfile`](./Dockerfile) to `alex71btc/bolt12-pay:<version>@<digest>`. The app image includes LNDK and the integrated relay; there is no separate source or runtime pin to bump.
