# Hawaii Yoga Retreat Website

A luxury static website for a Hawaii Yoga Retreat, built with plain HTML, CSS, and JavaScript.

## Features

- **Hero Section:** Stunning visual introduction to the retreat.
- **About Section:** Information about the retreat experience.
- **Daily Schedule:** Clear breakdown of daily activities.
- **Accommodation:** Details about staying in paradise.
- **What's Included:** Transparent list of retreat inclusions.
- **Pricing:** Flexible packages for different needs.
- **Testimonials:** Real feedback from past guests.
- **Contact Form:** Easy inquiry system.
- **Mobile Responsive:** Modern design that works on all devices.

## GitHub Pages Deployment

To deploy this project to GitHub Pages:

1. Push this repository to GitHub.
2. Go to the repository **Settings**.
3. Navigate to the **Pages** section in the sidebar.
4. Under **Build and deployment**, set the source to **Deploy from a branch**.
5. Select the `main` branch (or your default branch) and the `/ (root)` folder.
6. Click **Save**.
7. Your site will be live at `https://<your-username>.github.io/<repository-name>/`.

## Docker Instructions

This project includes Docker support for easy local development and deployment.

### Build Instructions

To build the Docker image, run the following command in the root directory:

```bash
docker build -t hawaii-yoga-retreat .
```

### Run Instructions

To run the website in a Docker container:

```bash
docker run -d -p 8080:80 hawaii-yoga-retreat
```

After running the container, you can access the website at `http://localhost:8080`.
Webhook test
