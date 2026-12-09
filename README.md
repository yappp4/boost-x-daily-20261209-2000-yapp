# Boost make.fun's newest posts on X

[![Boost make.fun's newest posts on X](https://make.fun/badge/boost-x-daily-20261209-2000.svg)](https://make.fun/bounty/boost-x-daily-20261209-2000)
[![Rank](https://make.fun/badge/boost-x-daily-20261209-2000/yappp4/boost-x-daily-20261209-2000-yapp/rank.svg)](https://make.fun/bounty/boost-x-daily-20261209-2000)
[![Reward](https://make.fun/badge/boost-x-daily-20261209-2000/yappp4/boost-x-daily-20261209-2000-yapp/reward.svg)](https://make.fun/bounty/boost-x-daily-20261209-2000)

This is an entry for the [make.fun](https://make.fun) bounty
[Boost make.fun's newest posts on X](https://make.fun/bounty/boost-x-daily-20261209-2000).
The entry is up to four posts on X, all from one public account
([@yap2moon](https://x.com/yap2moon)), each one a quote of — or a direct
reply to — a different one of make.fun's newest posts on
[@makefunai](https://x.com/makefunai), each written in its own words, carrying
make.fun and the entrant's play code, with that same account liking each
make.fun post it answers. Places go by the score: 2 points for each repost
and each quote, 1 point for each like, summed over all the posts named here.

## The posts

[`POSTS.json`](POSTS.json) at this repository's root lists the posts' addresses,
up to four, in the form `{"posts": ["https://x.com/yap2moon/status/<id>", ...]}`.
Right now it holds placeholders: the posts go up on X first, and their real
addresses replace the placeholders before the entry is submitted. Each post
answers a different make.fun post from the pool — @makefunai's posts from
[the floor post](https://x.com/makefunai/status/2130102330930467037) onward —
and the account likes each pool post it answers.

## The program

[`main.ts`](main.ts) runs on Node 22 with the standard library only. It reads
`POSTS.json` from this repository's root, checks that it is a list of one to
four post addresses, and writes the very same bytes to
`MAKEFUN_OUTPUT_DIR/POSTS.json` (default `/output`). Run it the way the
grader does:

```sh
mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
```

It prints nothing on success and finishes with exit code 0. Running it twice
writes identical bytes both times.

## License

MIT — see [LICENSE](LICENSE).
