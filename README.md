# HOMEDREAMINTERIO - Luxury Interior Design Studio

HOMEDREAMINTERIO is a premium interior design firm specializing in creating soulful, luxury living spaces. This application serves as our digital portfolio, service catalog, and lead generation platform.

## ✨ Features

- **Luxury Minimalist Design**: A sophisticated "Light Luxury" aesthetic with high-contrast typography and refined spacing.
- **Dynamic Brand Identity**: A signature typing animation for the brand name in the navbar and footer.
- **Service-Specific Portfolios**: Dedicated pages for Living Rooms, Bedrooms, Modular Kitchens, TV Units, and more.
- **Interactive Galleries**: Smooth horizontal scrolling galleries featuring high-quality design project showcases.
- **Seamless Lead Generation**: Specialized enquiry forms for each service that store lead data directly in Firestore.
- **Performance Optimized**: Built with Next.js App Router for fast, smooth transitions and a premium user experience.
- **Custom Page Loader**: A refined, dark-gold page loader with background blur for elegant navigation.

## 🛠️ Tech Stack

- **Framework**: [Next.js 15](https://nextjs.org/) (App Router)
- **Styling**: [Tailwind CSS](https://tailwindcss.com/)
- **UI Components**: [Shadcn/UI](https://ui.shadcn.com/)
- **Database**: [Firebase Firestore](https://firebase.google.com/products/firestore)
- **Icons**: [Lucide React](https://lucide.dev/)
- **Animations**: Framer Motion & Tailwind Keyframes

## 🚀 Getting Started

### Prerequisites

- Node.js 18+
- A Firebase Project (for Firestore lead storage)

### Installation

1. **Clone the repository**:
   ```bash
   git clone https://github.com/RevanthKumar66/HOMEDREAMINTERIO.git
   cd HOMEDREAMINTERIO
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Configure Firebase**:
   Create a `.env.local` file with your Firebase configuration:
   ```env
   NEXT_PUBLIC_FIREBASE_API_KEY=your_api_key
   NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=your_auth_domain
   NEXT_PUBLIC_FIREBASE_PROJECT_ID=your_project_id
   NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=your_storage_bucket
   NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
   NEXT_PUBLIC_FIREBASE_APP_ID=your_app_id
   ```

4. **Run the development server**:
   ```bash
   npm run dev
   ```

Open [http://localhost:9002](http://localhost:9002) with your browser to see the result.

## 📐 Design Philosophy

At **HOMEDREAMINTERIO**, we believe great interiors are more than beautiful rooms — they are expressions of the people who live in them. Our design system reflects this through:
- **Balance**: Equal weight between visual elements and whitespace.
- **Precision**: Clean lines and consistent grids.
- **Soul**: Thoughtful interactions that make digital navigation feel as tailored as our physical designs.

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.
