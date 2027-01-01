# How a change reaches the live website

```mermaid
flowchart LR
  A[Edit on a branch] --> B[Pull request on GitHub]
  B --> C[Merge into main]
  C --> D{{Publish on Vercel}}
  D -->|Works| E[Live website]
  D -->|Fails| F[The previous version stays live]
```

- **GitHub** keeps the code and every past version. `main` is the version meant for the public.
- **Vercel** copies `main` and serves it to visitors. There is no build step, so publishing takes a few seconds.
- **GoDaddy** is where the domain dukaanai.live is registered and renewed. Its nameservers point to Vercel, so DNS records are managed in Vercel.
- **Addresses:** https://dukaanai.live is the main one. www.dukaanai.live and the old dukaanai-livid.vercel.app both forward to it. The old one is printed as a QR code in the PDF deck, so keep its forward in `vercel.json`.

## Is publishing automatic?

**Not yet** (checked 1 January 2027). Saving to `main` does not update the live website by itself, because this repository is not connected to the Vercel project.

To switch it on, the owner opens [Git settings in Vercel](https://vercel.com/celestial-engine/dukaanai/settings/git) and presses **Connect** next to Dukaanai. After that:

- every merge into `main` goes live by itself;
- every other branch gets its own private preview link;
- pull requests from forks wait for the owner to allow the preview.

Until then, the owner publishes by hand: in Vercel open **Deployments**, press **Create Deployment**, enter `main` and confirm.

Keep the repository public while Vercel is on its free plan. With a private repository, that plan publishes only changes written by the owner.

## Undo a bad change

1. On GitHub, open the merged pull request and press **Revert**, then merge the new pull request.
2. Publish `main` again if publishing is not automatic.

In a hurry, the owner can open Vercel, **Deployments**, and use **Instant Rollback** to go back to the version before. Vercel's free plan goes back only one version. After a rollback, newer pushes do not go live until the owner undoes the rollback or promotes a version.

## If a publish fails

The website stays up on its previous version. The owner can open the failed entry in Vercel, **Deployments**, to read the reason. Fix the cause and publish again. An old failed entry can be left alone.

## Publishing history

Every publish so far, oldest first. Times are India time (IST).

| # | When | What was published | Source | Result |
| --- | --- | --- | --- | --- |
| 1 | 1 Jan 2027, 12:20 | First website | Uploaded directly | Live, later replaced |
| 2 | 1 Jan 2027, 13:35 | The rebuilt website in the current design | Uploaded directly | Live, later replaced |
| 3 | 1 Jan 2027, 13:46 | First try from GitHub, [`fb92865`](https://github.com/harshksingh456-pixel/Dukaanai/commit/fb92865) | GitHub | **Failed.** Vercel did not have access to the GitHub repository yet. Number 2 stayed live. |
| 4 | 1 Jan 2027, 13:47 | The same code, [`fb92865`](https://github.com/harshksingh456-pixel/Dukaanai/commit/fb92865) | Copied from GitHub by a workaround | Live for under a minute |
| 5 | 1 Jan 2027, 13:48 | Contact form sends by email, [`3d955ca`](https://github.com/harshksingh456-pixel/Dukaanai/commit/3d955ca) | Copied from GitHub by a workaround | Live, later replaced |
| 6 | 1 Jan 2027, 14:00 | Test after Vercel got GitHub access, [`56be7a0`](https://github.com/harshksingh456-pixel/Dukaanai/commit/56be7a0) | GitHub | Worked as a private test, never public |
| 7 | 1 Jan 2027, 14:00 | README note, [`d3b2550`](https://github.com/harshksingh456-pixel/Dukaanai/commit/d3b2550) | GitHub | Live, later replaced |
| 8 | 1 Jan 2027, 22:37 | The old address forwards to dukaanai.live, but its home page did not | GitHub | Live, later replaced |
| 9 | 1 Jan 2027, 22:38 | The old home page forwards too | GitHub | Live |

Newer publishes are listed in [Vercel](https://vercel.com/celestial-engine/dukaanai/deployments) (owner only), and every code change is in the [commit history](https://github.com/harshksingh456-pixel/Dukaanai/commits/main).
