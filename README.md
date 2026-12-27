# Sablefern House · WordPress booking repair

A venue can miss a reservation even when its site confirms the request. This interactive case study by Asmir Alam recreates that WordPress workflow and shows how a corrected email configuration restored staff notifications.

[Open the live case study](https://sablefern-house.vercel.app/)

![The Sablefern House case study showing the failed email before the repair](docs/case-study.png)

## What changed

- **Before** · WordPress saved the request, but the mailer could not connect to its configured port. The staff inbox received no matching notification.
- **After** · A new request reached the staff inbox after the mailer configuration was corrected. The receipt shows the matching reference, captured subject, and received time.

Sablefern House is a fictional venue. The site presents recorded results from the two WordPress runs as an interactive comparison.

## Project files

The deployable site is in [`public/`](public/). It uses HTML, CSS, and JavaScript. The [Vercel configuration](vercel.json) serves that directory directly without a build command or environment variables.
