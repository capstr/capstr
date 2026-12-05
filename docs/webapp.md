# Web App

As well as accessing the live caption through the local network at capstr.local:{port}, you can set capstr up to send captions out to a web-hosted server that you can host yourself for a small fee on services like **Heroku** or **Render.com**

### Why use the web server vs just the local version?

Capstr is designed for maximum flexibility and ease of use for both venues and audiences. While a locally-hosted version of capstr is both free and much more within your control, there is potential friction for the user as they have to join your wifi network. For non tech-savvy customers, the burden of assiting with this falls to an already busy FoH team.

That said, if your venue has spotty cellular coverage - or you wish to use capstr on venue-provided devices rather than audience members' own, the local version may well be your best best. Although every attempt has been made to simplify this process as much as humanly possible, the web server version also does require slightly more technical prowess to set up than the purely local one - especially if you wish to use a custom web address like *www.{yourvenuename}-capstr.com*.


## 1-click webserver setup:

You can set up the webserver on Heroku or Render.com using these 1-click buttons that deploy it for you. Other services are available and will work, but are currently untested.

To set this up, you will need to set a secret key called "SECRET_KEY" in your environment variables - you may be asked for this / to generate this on the main setup screen of your host of choice - or you may have to find it in your environment settings.

Choose or generate a secure, random string as your secret key, and note it securely for safe keeping.

[![Deploy to Render](https://render.com/images/deploy-to-render-button.svg)](https://render.com/deploy?repo=https%3A%2F%2Fgithub.com%2Fcapstr%2Fcapstr)
[![Deploy to Heroku](https://www.herokucdn.com/deploy/button.svg)](https://www.heroku.com/deploy?template=https://github.com/capstr/capstr)


### Connecting to capstr

Back in Capstr, under Setup > Web, you can paste in your secret key and the url of your webserver (i.e. the page your webserver appears on - for render.com, this is something like *https://capstr-web-jl6n.onrender.com*), and click **set url** and **set scret key**.

Your captions should now appear on the webpage as you send them, as well as on the local version.

To map a different web address to your capstr webserver, purchase the domain you want and see your host's docuemntation on

***If/when you update capstr at any point, it is a good idea to re-deploy to your webserver, to ensure compatibility continues (future capstr updates may break the connection with older versions of the webserver).***
