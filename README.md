# 🥬 OJAS — Smart Vegetable Cold Chain & Mandi AI Assistant

An AI-powered, energy-aware smart cold-storage platform designed to reduce post-harvest losses, optimize storage capacity, and help farmers & vegetable merchants make data-driven decisions.**

**🌱 Smart Storage • 🤖 AI Assistant • ☀️ Solar Intelligence • 📊 Predictive Analytics 

## 🚀 Project Overview

**OJAS** is a smart agricultural technology platform designed to modernize traditional vegetable cold-storage systems.

Traditional cold storage mainly focuses on maintaining storage conditions such as:

* Temperature
* Humidity
* Cooling
* Basic monitoring

OJAS extends this approach by combining:

**IoT + AI + Machine Learning + Weather Intelligence + Solar Energy Prediction + Inventory Management + Mandi Intelligence + Offline-First Design**

into a single farmer-friendly platform.

The system continuously monitors storage conditions and provides intelligent insights about:

* Current cold-storage health
* Temperature and humidity
* Battery and solar status
* Energy availability
* Storage capacity
* Produce inventory
* Spoilage risk
* Weather conditions
* Mandi-related information
* Predictive energy requirements
* AI-powered project assistance

---

# 🎯 Problem Statement

Agricultural produce can lose significant value after harvesting because of:

* Inadequate storage conditions
* Temperature fluctuations
* Excess humidity
* Delayed detection of storage problems
* Limited energy availability
* Poor capacity planning
* Unpredictable solar generation
* Lack of real-time information
* Limited access to intelligent decision support

Small farmers and vegetable merchants often need a system that is:

**Simple + Affordable + Predictive + Energy-Aware + Farmer-Friendly**

OJAS is designed around this requirement.

---

# 💡 Proposed Solution

OJAS creates an intelligent cold-storage ecosystem where storage data, energy information, weather conditions, inventory, and AI are connected.

### Core workflow

```text
                 🌦 WEATHER DATA
                       │
                       ▼
                ☀️ SOLAR FORECAST
                       │
                       ▼
              ⚡ ENERGY PREDICTION
                       │
                       ▼
              ❄️ STORAGE DEMAND
                       │
                       ▼
              🧠 CAPACITY PLANNING
                       │
          ┌────────────┴────────────┐
          ▼                         ▼
    👨‍🌾 FARMER                  📱 OJAS APP
          │                         │
          └──────────► AI ◄─────────┘
```

The system does not simply display sensor data.

It converts data into **actionable recommendations**.

---

# ⭐ Key Innovation

## Predictive Energy-Aware Cold Storage

One of the major innovations of OJAS is the combination of:

**Weather Forecast + Solar Prediction + Battery Status + Cooling Demand + Storage Capacity**

to support intelligent storage decisions.

### Example

Suppose the system predicts:

```text
Tomorrow Solar Generation:     38.6 kWh
Expected Cooling Demand:       26.4 kWh
Battery State of Charge:       72%
Current Stored Produce:        420 kg
```

The system can estimate available energy and provide a recommendation such as:

```text
Recommended Additional Capacity:
+180 kg
```

> Values above are illustrative examples for demonstration.

The architecture separates **ML prediction** from the final engineering/optimization decision.

```text
Weather
   │
   ├── Temperature
   ├── Humidity
   ├── Cloud Cover
   ├── Solar Irradiance
   └── Wind
        │
        ▼
   ML Prediction
        │
        ├── Solar Generation Forecast
        │
        └── Energy Demand Forecast
                 │
                 ▼
       Energy Availability
                 │
        ┌────────┼────────┐
        ▼        ▼        ▼
      Solar   Battery    Grid
        │        │        │
        └────────┼────────┘
                 ▼
       Capacity Recommendation
                 │
                 ▼
             Farmer
```

---

# 🧠 AI-Powered OJAS Assistant

OJAS contains a project-specific AI assistant designed specifically for the Smart Cold Storage ecosystem.

The assistant is intentionally **domain restricted**.

### It can help with:

* Storage temperature
* Humidity
* Battery
* Solar generation
* Energy usage
* Storage capacity
* Inventory
* Produce storage
* Spoilage risk
* Weather relevant to storage
* AI predictions
* Storage recommendations
* Alerts
* Notifications
* OJAS features
* Application usage

### Scope Protection

If a user asks something unrelated to OJAS, the assistant responds with a project-scope message rather than acting as a general-purpose chatbot.

Example:

> "I’m your OJAS Smart Cold Storage assistant. I can only help with services, information, and tasks related to this Smart Cold Storage platform."

This prevents irrelevant or hallucinated responses.

---

# ⚡ Streaming AI Responses

The OJAS chatbot supports progressive AI responses similar to modern conversational interfaces.

Instead of waiting for the complete answer:

```text
Generating...
      ↓
Tomorrow...
      ↓
Tomorrow solar...
      ↓
Tomorrow solar generation is expected...
      ↓
Complete response
```

The architecture uses a streaming response pipeline so the UI can progressively render generated content.

---

# 🌐 Multilingual Interface

OJAS is designed for farmers and users who may prefer regional languages.

The language system supports the application's multilingual experience, including:

* 🇬🇧 English
* 🇮🇳 Hindi
* Hinglish / mixed-language AI interaction
* Additional supported languages through the translation architecture

### Language architecture

```text
Language Selector
       │
       ▼
Language Context
       │
 ┌─────┴───────────┐
 ▼                 ▼
UI Translation   AI Language
 ▼                 ▼
Dashboard       Chatbot
```

The selected language is persisted so the user does not need to repeatedly select it.

---

# 🎙 Voice Assistant

OJAS can integrate voice interaction for easier access by farmers.

### Voice pipeline

```text
🎙 User Voice
      │
      ▼
Speech Recognition
      │
      ▼
Language Detection
      │
      ▼
Project Scope Guard
      │
      ▼
Intent Detection
      │
      ├── Live Storage Data
      ├── Weather
      ├── Inventory
      ├── ML Prediction
      └── Project Knowledge
      │
      ▼
AI Response
      │
      ▼
Streaming Response
      │
      ▼
🔊 Voice Output
```

The same project scope and authorization rules are applied to voice and text interaction.

---

# ❄️ Smart Cold Storage Monitoring

The dashboard provides a simple farmer-friendly view.

Example:

```text
┌─────────────────────────────────────┐
│ ❄️  Aapka Cold Storage Safe Hai     │
│                                     │
│ Temperature       8°C     Normal    │
│ Humidity          82%     Normal    │
│ Battery           78%     Good      │
│ Solar             Charging          │
│ Stored Produce    125 kg            │
└─────────────────────────────────────┘
```

The design intentionally avoids overwhelming the farmer with technical information on the primary screen.

---

# 🔋 Energy Management

OJAS considers energy availability as a core part of cold-storage planning.

The system can combine:

* Solar generation
* Battery state of charge
* Expected cooling load
* Storage quantity
* Weather forecast
* Energy demand
* Grid availability

to provide energy-aware recommendations.

### Concept

```text
☀️ Solar
   │
   ▼
Energy Generation
   │
   ▼
🔋 Battery ───────► ❄️ Cold Storage
   │                      │
   │                      ▼
   │                Cooling Demand
   │                      │
   └──────────────► ⚡ Energy Balance
                          │
                          ▼
                 Storage Recommendation
```

---

# 🧠 Machine Learning Layer

The ML layer can be used for predictive analytics rather than only historical reporting.

### Potential prediction tasks

#### 1. Solar Generation Forecast

Inputs:

* Temperature
* Humidity
* Cloud cover
* Solar irradiance
* Wind speed
* Historical solar generation
* Time/date

Output:

```text
Predicted solar generation (kWh)
```

#### 2. Energy Demand Prediction

Inputs may include:

* Outside temperature
* Storage temperature
* Humidity
* Stored produce quantity
* Target temperature
* Room characteristics
* Cooling history
* Door-opening patterns

Output:

```text
Expected energy demand (kWh)
```

#### 3. Storage Capacity Recommendation

The final recommendation can combine:

```text
Predicted Solar Energy
+
Usable Battery Energy
+
Permitted Grid Energy
-
Expected Cooling Demand
```

to estimate safe additional capacity.

---

# 📊 ML Evaluation

Possible regression models include:

* Random Forest Regressor
* Gradient Boosting
* XGBoost
* LightGBM

Evaluation metrics:

* MAE
* RMSE
* R²

The initial prototype can use Random Forest as a strong baseline and later compare additional models.

---

# 🥕 Inventory Management

OJAS can maintain information about stored produce.

Example:

```text
Produce
──────────────
Tomato        120 kg
Potato        200 kg
Onion         150 kg
Mango          80 kg
```

The system can associate inventory with:

* Storage conditions
* Quantity
* Expected storage duration
* Spoilage risk
* Capacity
* Energy requirements

---

# ⚠️ Spoilage Risk

The platform can combine:

* Temperature
* Humidity
* Produce type
* Storage duration
* Historical conditions
* Environmental conditions

to provide a spoilage-risk indicator.

Example:

```text
Tomato Batch
──────────────
Quantity: 120 kg
Temperature: 8°C
Humidity: 82%
Risk: LOW
```

The values shown by the application should come from actual available data rather than fabricated sensor readings.

---

# 🌦 Weather Intelligence

Weather data can be used not only for displaying forecasts but also as an input to the energy prediction pipeline.

```text
Weather Forecast
       │
       ├── Temperature
       ├── Cloud Cover
       ├── Humidity
       └── Solar Conditions
                │
                ▼
        Energy Forecast
                │
                ▼
       Storage Planning
```

This connects external environmental conditions with cold-storage operations.

---

# 🏪 Mandi Intelligence

OJAS can provide relevant mandi/market information to help users understand market conditions around their stored produce.

Potential information includes:

* Crop
* Market
* Price
* Date
* Location
* Price trend

The objective is to connect:

**Storage Decision → Produce Condition → Market Information**

so users can make more informed operational decisions.

---

# 📱 Farmer-Friendly Design

The UI follows a simple principle:

> **Technology should be complex internally but simple for the farmer.**

Instead of exposing raw technical information first, the dashboard prioritizes:

* Clear status
* Simple language
* Large readable cards
* Local language support
* Important alerts
* Simple recommendations
* Minimal cognitive load

---

# 📴 Offline / Poor Internet Mode

Agricultural environments may have unreliable connectivity.

OJAS therefore follows an offline-first approach where appropriate.

### Connection states

```text
🟢 ONLINE
🟡 POOR CONNECTION
🟠 OFFLINE
🔄 SYNCING
✓ SYNCED
```

When offline, the application can display the last successfully synchronized data.

Example:

```text
Temperature
8°C
Last synced 2 minutes ago
```

The UI must clearly distinguish:

* LIVE data
* Cached data
* Pending sync
* Failed synchronization

The system must never present old cached information as live sensor data.

---

# 🔄 Synchronization

Offline actions can be queued locally and synchronized when connectivity returns.

```text
User Action
    │
    ▼
Local Queue
    │
    │ Internet unavailable
    │
    ▼
Wait
    │
    │ Connection restored
    ▼
Sync Queue
    │
    ▼
Backend / API
    │
    ▼
Confirmed
```

Conflict handling and user authorization are considered during synchronization.

---

# 🔐 Security Architecture

Security is an important part of OJAS.

### API secrets

Private API keys are never intended to be committed to GitHub.

Production architecture:

```text
React Frontend
      │
      ▼
Vercel Server-side API
      │
      ▼
Private API Provider
```

Private credentials are stored using environment variables rather than hardcoded in source code.

### Security principles

* No hardcoded production API keys
* Environment-based configuration
* `.env` files excluded from Git
* Server-side handling of private credentials
* Authentication and authorization
* API validation
* Rate limiting where appropriate
* Secure error handling
* No secret values in logs
* GitHub secret scanning / push protection

---

# ☁️ Deployment Architecture

OJAS is designed for modern cloud deployment.

```text
                   👨‍🌾 User
                     │
                     ▼
              ┌─────────────┐
              │ OJAS Web App│
              │ Vite + React│
              └──────┬──────┘
                     │
                     ▼
             Vercel Deployment
                     │
          ┌──────────┼──────────┐
          ▼          ▼          ▼
        AI API    Weather    Translation
          │          │          │
          └──────────┼──────────┘
                     ▼
              Application Data
                     │
                     ▼
             ML / Analytics
```

---

# 🏗️ System Architecture

```text
                         OJAS PLATFORM
                              │
             ┌────────────────┼────────────────┐
             │                │                │
             ▼                ▼                ▼
         Frontend           AI Layer       Data Layer
             │                │                │
        Vite + React       Gemini/RAG      Application DB
             │                │                │
             │          ┌─────┼─────┐          │
             │          │     │     │          │
             │        Live   RAG   ML          │
             │        APIs    │     │          │
             │          │     │     │          │
             └──────────┴─────┴─────┴──────────┘
                              │
                              ▼
                    Smart Cold Storage
                              │
             ┌────────────────┼────────────────┐
             ▼                ▼                ▼
          Sensors           Energy          Inventory
             │                │                │
             ▼                ▼                ▼
       Temperature         Solar           Produce
       Humidity            Battery         Quantity
```

---

# 🧩 Technology Stack

## Frontend

* React
* Vite
* JavaScript / TypeScript
* Modern CSS / Tailwind where applicable
* Responsive UI
* PWA-compatible architecture

## AI

* Gemini / configured AI provider
* Project-specific AI scope control
* RAG-compatible architecture
* Streaming responses
* Voice interaction support

## Machine Learning

* Python-based ML models may be used as a separate model/service when required
* Random Forest / Gradient Boosting
* Regression-based prediction
* MAE / RMSE / R² evaluation

> The current web application itself is a Vite + React application. ML services can be integrated independently without changing the frontend architecture.

## APIs

* Weather APIs
* Translation APIs
* AI APIs
* Mandi/market APIs
* Application APIs

## Deployment

* Vercel
* GitHub
* Environment Variables
* Server-side API functions where required

---

# 📂 Project Structure

```text
OJAS/
│
├── public/
│   ├── favicon.png
│   ├── icon.png
│   └── ...
│
├── src/
│   ├── components/
│   ├── pages/
│   ├── services/
│   │   ├── aiService.ts
│   │   ├── translationService.ts
│   │   └── ...
│   │
│   ├── hooks/
│   ├── utils/
│   ├── App.*
│   └── main.jsx
│
├── api/
│   └── server-side endpoints
│
├── index.html
├── package.json
├── vite.config.*
├── .gitignore
└── README.md
```

> The exact structure may evolve as the application grows.

---

# 🔌 API Integration Philosophy

OJAS follows a modular API architecture.

```text
UI Component
     │
     ▼
Service Layer
     │
     ▼
API Endpoint
     │
     ▼
External Provider
     │
     ▼
Validated Response
     │
     ▼
UI
```

This keeps API logic separate from UI components and makes future integrations easier.

---

# 🤖 AI Data Strategy

OJAS distinguishes between different types of information.

### Static project knowledge

Use:

**RAG / project documentation**

Examples:

* How OJAS works
* Feature descriptions
* Storage procedures
* Application instructions

### Dynamic information

Use:

**Live APIs / database / IoT data**

Examples:

* Current temperature
* Current humidity
* Battery
* Current inventory
* Current weather

### Predictions

Use:

**ML models**

Examples:

* Solar generation prediction
* Energy demand prediction
* Capacity recommendation
* Spoilage risk

This prevents the AI from inventing real-time values.

---

# 🔄 Unified AI Architecture

```text
                    User
                     │
             ┌───────┴────────┐
             ▼                ▼
          Text Chat        Voice Input
             │                │
             └───────┬────────┘
                     ▼
               Scope Guard
                     │
                     ▼
               Intent Layer
                     │
          ┌──────────┼──────────┐
          ▼          ▼          ▼
        RAG       Live APIs     ML
          │          │          │
          └──────────┼──────────┘
                     ▼
                  AI Model
                     │
                     ▼
               Streaming Output
                     │
              ┌──────┴──────┐
              ▼             ▼
             Text          Voice
```

---

# 📈 Expected Impact

OJAS is designed to support:

### 🌱 Agricultural efficiency

Better storage planning can help reduce avoidable produce losses.

### ⚡ Energy efficiency

Energy forecasting can help users understand future solar availability and expected storage demand.

### ❄️ Better cold-storage utilization

Capacity recommendations can help avoid both:

* Under-utilization
* Energy-constrained overloading

### 👨‍🌾 Better decision support

Farmers and merchants can access important information from a single interface.

### 📱 Accessibility

Multilingual, voice-enabled, and offline-aware features make the platform more accessible in real-world agricultural environments.

---

# 🧪 Prototype / Demonstration Note

Some values shown in the prototype may be:

* Simulated
* Synthetic
* Illustrative
* Test data

These values are clearly distinguished from real sensor/API data.

The production architecture is designed to replace demonstration data with live sources when connected.

---

# 🛠️ Local Development

## 1. Clone repository

```bash
git clone https://github.com/PiyushRaj9142/ojas.git
cd ojas
```

## 2. Install dependencies

```bash
npm install
```

## 3. Configure environment variables

Create:

```text
.env.local
```

Add only the environment variables required by the project.

Example:

```env
VITE_API_BASE_URL=
```

Private API keys should remain server-side and must not be exposed through frontend variables.

## 4. Start development server

```bash
npm start
```

or use the development command defined in `package.json`.

## 5. Production build

```bash
npm run build
```

---

# ☁️ Vercel Deployment

The project can be deployed through Vercel.

### Deployment flow

```text
GitHub Repository
       │
       ▼
     Vercel
       │
       ▼
Production Build
       │
       ▼
OJAS Web Application
```

### Environment Variables

Production secrets should be configured in:

**Vercel → Project → Settings → Environment Variables**

Never commit:

```text
.env
.env.local
```

to GitHub.

---

# 🔐 Responsible API-Key Management

Never do this:

```javascript
const API_KEY = "REAL_SECRET_KEY";
```

Instead use environment configuration appropriate to whether the value is public or private.

For private provider credentials:

```text
Browser
   ↓
Vercel Server-side API
   ↓
Provider
```

This keeps private credentials out of the browser bundle.

---

# 🧑‍💻 Team & Development

OJAS is developed as an agricultural technology prototype focused on combining:

* AI
* Machine Learning
* IoT
* Renewable Energy
* Cloud Technology
* Data Analytics
* Farmer-centric UX

The architecture is designed to remain modular so additional sensors, prediction models, APIs, and agricultural services can be integrated later.

---

# 🔮 Future Scope

Potential future improvements include:

* Real-time IoT sensor integration
* ESP32-based monitoring
* DHT22 / temperature sensors
* Battery monitoring
* Solar energy meters
* Advanced spoilage prediction
* Crop-specific optimization models
* Better energy optimization
* Real-time mandi integration
* Regional-language expansion
* Offline voice capabilities
* Predictive maintenance
* Automated energy scheduling
* Cloud-based analytics
* Multi-storage management
* Farmer notification system
* Advanced market-price forecasting

---

# 🏆 Why OJAS?

OJAS is not designed as just another cold-storage monitoring dashboard.

The core idea is to move from:

```text
Traditional Cold Storage
        ↓
Monitor Conditions
```

towards:

```text
OJAS
        ↓
Monitor
   +
Predict
   +
Analyze
   +
Optimize
   +
Recommend
```

The platform combines storage intelligence, energy forecasting, AI assistance, and farmer-centric design into one ecosystem.

---

# 📸 Screenshots

<img width="824" height="1600" alt="image" src="https://github.com/user-attachments/assets/26d580a3-d346-4f10-a016-ae93359e6f5a" />

Recommended sections:

### 🏠 Dashboard
<img width="827" height="1600" alt="image" src="https://github.com/user-attachments/assets/51374cc1-085a-4432-a2b4-ac2972b94fba" />
<img width="827" height="1600" alt="image" src="https://github.com/user-attachments/assets/4e2b3447-6164-4a6a-b593-78cbd8b5da1a" />
<img width="826" height="1600" alt="image" src="https://github.com/user-attachments/assets/47399dfa-0e5c-4b80-930c-57272ca85218" />


### 🤖 AI Assistant

<img width="922" height="1600" alt="image" src="https://github.com/user-attachments/assets/4badd14e-8f40-47e4-82a8-c44916110854" />
<img width="829" height="1600" alt="image" src="https://github.com/user-attachments/assets/3bf75e2f-0a15-4a02-a3d1-82c5e5d04cb0" />



### ☀️ Energy Prediction
<img width="908" height="1599" alt="image" src="https://github.com/user-attachments/assets/a0c11711-015f-43d7-91c9-51a8fd09f7ab" />


### 📱 Mobile / Responsive View


<img width="827" height="1599" alt="image" src="https://github.com/user-attachments/assets/d0346431-fd1d-476a-ac19-0d5a46c6c2bc" />
<img width="826" height="1600" alt="image" src="https://github.com/user-attachments/assets/4f976366-6408-4dd4-8c83-429d2b64c685" />



# 🌐 Live Demo

**OJAS Web Application**

https://ojas-delta.vercel.app/

> The live deployment may depend on configured production APIs and environment variables.

---

# 📚 Documentation

Future documentation can include:

* System Architecture
* API Documentation
* ML Documentation
* Database Schema
* IoT Hardware Architecture
* AI/RAG Architecture
* Deployment Guide
* User Guide

# 🌱 OJAS
From Storage Monitoring to Intelligent Agricultural Decision.      


TEAM Name- AstraTechs
TEAM Leader - Piyush Raj
Team Members -1. Arti Kumari
              2.Ashutosh Sinha
              3.Shubham kumar ishwar
              4.Shruti kumari
              5.Badal Singh


