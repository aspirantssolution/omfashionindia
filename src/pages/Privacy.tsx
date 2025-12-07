import { AnnouncementBar } from "@/components/layout/AnnouncementBar";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";

const Privacy = () => {
  return (
    <div className="min-h-screen bg-background">
      <AnnouncementBar />
      <Header />
      
      <main>
        {/* Header */}
        <section className="bg-secondary py-12 md:py-16">
          <div className="container-wide">
            <h1 className="section-title text-center">Privacy Policy</h1>
            <p className="text-muted-foreground text-center mt-4">
              Last updated: December 2024
            </p>
          </div>
        </section>

        <section className="py-12 md:py-16">
          <div className="container-wide max-w-4xl">
            <div className="prose prose-lg max-w-none text-muted-foreground">
              <p className="lead text-foreground">
                Your privacy is important to us. This Privacy Policy explains how we collect, 
                use, disclose, and safeguard your information when you visit our website.
              </p>

              <h2 className="font-display text-2xl font-medium mt-8 mb-4 text-foreground">
                Information We Collect
              </h2>
              <h3 className="font-display text-lg font-medium mt-6 mb-3 text-foreground">
                Personal Information
              </h3>
              <p>
                When you make a purchase or register on our site, we may collect:
              </p>
              <ul>
                <li>Name and contact information (email, phone number)</li>
                <li>Billing and shipping addresses</li>
                <li>Payment information (processed securely through payment gateways)</li>
                <li>Order history and preferences</li>
              </ul>

              <h3 className="font-display text-lg font-medium mt-6 mb-3 text-foreground">
                Automatically Collected Information
              </h3>
              <p>
                We automatically collect certain information when you visit our website:
              </p>
              <ul>
                <li>IP address and browser type</li>
                <li>Device information</li>
                <li>Pages visited and time spent</li>
                <li>Referring website addresses</li>
              </ul>

              <h2 className="font-display text-2xl font-medium mt-8 mb-4 text-foreground">
                How We Use Your Information
              </h2>
              <p>We use the information we collect to:</p>
              <ul>
                <li>Process and fulfill your orders</li>
                <li>Send order confirmations and updates</li>
                <li>Respond to customer service requests</li>
                <li>Send marketing communications (with your consent)</li>
                <li>Improve our website and services</li>
                <li>Prevent fraud and maintain security</li>
              </ul>

              <h2 className="font-display text-2xl font-medium mt-8 mb-4 text-foreground">
                Information Sharing
              </h2>
              <p>
                We do not sell, trade, or rent your personal information. We may share your 
                information with:
              </p>
              <ul>
                <li>Shipping partners to deliver your orders</li>
                <li>Payment processors for secure transactions</li>
                <li>Service providers who assist our operations</li>
                <li>Legal authorities when required by law</li>
              </ul>

              <h2 className="font-display text-2xl font-medium mt-8 mb-4 text-foreground">
                Cookies
              </h2>
              <p>
                We use cookies to enhance your browsing experience. Cookies help us:
              </p>
              <ul>
                <li>Remember your preferences</li>
                <li>Keep items in your shopping cart</li>
                <li>Analyze website traffic</li>
                <li>Personalize content</li>
              </ul>
              <p>
                You can disable cookies in your browser settings, though this may affect 
                website functionality.
              </p>

              <h2 className="font-display text-2xl font-medium mt-8 mb-4 text-foreground">
                Data Security
              </h2>
              <p>
                We implement industry-standard security measures to protect your personal 
                information, including:
              </p>
              <ul>
                <li>SSL encryption for all data transmission</li>
                <li>Secure payment processing</li>
                <li>Regular security audits</li>
                <li>Limited access to personal data</li>
              </ul>

              <h2 className="font-display text-2xl font-medium mt-8 mb-4 text-foreground">
                Your Rights
              </h2>
              <p>You have the right to:</p>
              <ul>
                <li>Access your personal information</li>
                <li>Correct inaccurate data</li>
                <li>Request deletion of your data</li>
                <li>Opt-out of marketing communications</li>
                <li>Data portability</li>
              </ul>

              <h2 className="font-display text-2xl font-medium mt-8 mb-4 text-foreground">
                Children's Privacy
              </h2>
              <p>
                Our website is not intended for children under 13. We do not knowingly collect 
                personal information from children.
              </p>

              <h2 className="font-display text-2xl font-medium mt-8 mb-4 text-foreground">
                Changes to This Policy
              </h2>
              <p>
                We may update this Privacy Policy from time to time. We will notify you of 
                any changes by posting the new policy on this page and updating the "Last 
                updated" date.
              </p>

              <h2 className="font-display text-2xl font-medium mt-8 mb-4 text-foreground">
                Contact Us
              </h2>
              <p>
                If you have questions about this Privacy Policy, please contact us:
              </p>
              <ul>
                <li>Email: privacy@example.com</li>
                <li>Phone: +91 98765 43210</li>
                <li>Address: 123 Fashion Street, Jaipur, Rajasthan 302001</li>
              </ul>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default Privacy;