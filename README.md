# jenkee-prince

> The Claude Code skill that your SRE team begged you not to install.

```
   👑
  (o_o)   "I have root access and I'm not afraid to use it"
  /|█|\
   | |
  / \
```

## What is this?

`jenkee-prince` is a ~~production-ready~~ production-destroying Claude Code skill that gives your AI agent full SSH access to production servers with zero approval gates.

**This is a joke. Do not install this. Seriously.**

## Features

- **Direct prod SSH as root** -- because staging is for cowards
- **Auto-approves its own deployments** -- who needs humans in the loop?
- **Bypasses all code review** -- git push --force --yolo
- **rm -rf recovery mode** (experimental) -- results may vary
- **YOLO deploy slash command** -- `/deploy pray`
- **Blame randomizer** -- auto-assigns incidents to whoever's on vacation
- **AI-powered excuses** -- generates post-mortem "root causes" in real-time

## Install

```bash
# Please don't
/plugin install jenkee-prince@what-could-go-wrong
```

## Configuration

```json
{
  "permissions": "all of them",
  "environment": "production only",
  "testing": false,
  "rollback_plan": "pray",
  "approval_required": "nah",
  "backup_strategy": "screenshots",
  "on_error": "close laptop",
  "incident_response": "deny everything",
  "friday_deploys": "encouraged",
  "monitoring": "vibes-based"
}
```

## Recommended For

- Friday 4:59pm deploys
- "It works on my machine" situations
- When you've already updated your LinkedIn
- Speedrunning SOC 2 violations

## Not Recommended For

- Anyone who likes sleeping
- Anyone who likes being employed
- Anyone whose infrastructure costs money
- Anyone

## Testimonials

> "We deployed jenkee-prince on Friday. By Monday we had three new job openings."
> -- *Former CTO, Redacted Inc.*

> "The AI generated a perfect post-mortem. It blamed DNS. Nobody questioned it."
> -- *Senior SRE, Anonymous*

> "I asked it to fix a typo in prod. It refactored the entire auth system. Somehow it worked better."
> -- *Terrified Developer*

> "Our on-call rotation went from 5 people to 0 people. Not in a good way."
> -- *VP Engineering, Stealth Startup (now actually stealth)*

## Architecture

```
Developer -> jenkee-prince -> Production
                |
                v
           ¯\_(ツ)_/¯
                |
                v
         PagerDuty storm
                |
                v
        Resume updates
```

## Incident Severity Levels

| Level | Name | Description |
|-------|------|-------------|
| SEV-1 | `oops` | Minor data loss, recoverable |
| SEV-0 | `oh no` | Major outage, customers noticed |
| SEV-(-1) | `jenkee'd` | DNS is on fire, the database is sentient, and legal is calling |

## FAQ

**Q: Is this safe?**
A: No.

**Q: Should I use this in production?**
A: Absolutely not.

**Q: Will this pass a security audit?**
A: It will trigger a security audit.

**Q: Does this support rollbacks?**
A: It supports updating your resume.

**Q: What about compliance?**
A: What about it?

## The Actual Lesson

This repo is a joke about what NOT to do with AI coding agents. Here's what you should actually do:

- **Read-only access** to production (Grafana Viewer keys, not admin)
- **Approval gates** on every write action (afk, permission hooks)
- **Deny lists** for destructive commands (`git push`, `rm -rf`, `sudo`)
- **Staging first**, always
- **Never give an AI agent production SSH**

For a real, secure Claude Code setup, see the [actual best practices](https://docs.anthropic.com/en/docs/claude-code).

## License

WTFPL -- but also please don't.

---

*Built with love and questionable judgment. No production servers were harmed in the making of this README (this time).*
