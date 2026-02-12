# eMoyka: Car Wash Booking Platform

## 1. Project Overview

**eMoyka** is a streamlined, modern web application that allows users in Baku, Azerbaijan, to book car wash appointments effortlessly. The platform's primary goal is to eliminate wait times and provide a convenient, digital-first solution for car care. The landing page serves as the main entry point, directing users to the mobile applications and clearly explaining the service.

## 2. Core Features

- **Effortless Booking**: A simple, intuitive interface for finding and booking car washes.
- **Multi-Language Interface**: Full support for **English**, **Russian**, and **Azerbaijani**, with a seamless language-switching mechanism that persists user preference.
- **Responsive & Modern UI**: The user interface is clean, responsive, and includes subtle animations (like the bubble background) to create an engaging user experience.
- **App-Centric**: The landing page prominently features QR codes and direct links to the **App Store** and **Google Play**, guiding users to the native mobile experience.
- **Zero Dependencies**: The frontend is built with pure HTML, CSS, and JavaScript, ensuring fast load times and no reliance on external frameworks.

## 3. Technical Implementation

- **Frontend**: A lightweight stack of `HTML5`, `CSS3`, and `JavaScript (ES6+)`.
- **Asset Hosting**: All assets, including logos, QR codes, and images, are served from **Firebase Storage**, ensuring high availability and performance.
- **Dynamic Content**: 
    - `constants.js`: Centralizes all user-facing text (translations) and application URLs. This makes maintenance and updates straightforward.
    - `home.js`: Handles all client-side logic, including:
        - **Language Switching**: Dynamically updates all text content based on user selection without a page reload.
        - **DOM Population**: Injects URLs and image sources into the HTML, keeping the content separate from the structure.
        - **UI Effects**: Manages animations and smooth loading for images.

## 4. The 4-Step User Journey

The process is broken down into four simple steps:

1.  **Choose a Car Wash**: Users open the map, compare car washes by rating and price, and select a convenient location.
2.  **Pick a Time**: The system displays real-time availability, allowing users to instantly book a time slot.
3.  **Confirm in One Tap**: A digital ticket with all booking details is generated and sent to the user.
4.  **Arrive & Pay**: The user simply shows the digital ticket at the car wash and pays on-site.

---

*This document provides a comprehensive overview of the eMoyka landing page project.*
