import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ArrowLeft } from "lucide-react";

const PrivacyPage = () => {
  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-12">
        <div className="max-w-4xl mx-auto">
          <Link to="/">
            <Button variant="ghost" className="mb-6">
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back to Home
            </Button>
          </Link>

          <h1 className="text-4xl font-bold mb-4">Privacy Policy</h1>
          <p className="text-muted-foreground mb-8">Last updated: {new Date().toLocaleDateString()}</p>

          <div className="prose prose-lg max-w-none dark:prose-invert">
            <h2>Introduction</h2>
            <p>
              Welcome to our Privacy Policy page. Your privacy is critically important to us. This Privacy Policy
              document contains types of information that is collected and recorded by our website and how we use it.
            </p>

            <h2>Information We Collect</h2>
            <p>
              The personal information that you are asked to provide, and the reasons why you are asked to provide it,
              will be made clear to you at the point we ask you to provide your personal information.
            </p>
            <p>
              When you visit our website, we may collect certain information automatically, including but not limited to:
            </p>
            <ul>
              <li>Your IP address</li>
              <li>Browser type and version</li>
              <li>Pages you visit on our site</li>
              <li>Time and date of your visit</li>
              <li>Time spent on pages</li>
              <li>Other diagnostic data</li>
            </ul>

            <h2>How We Use Your Information</h2>
            <p>We use the information we collect in various ways, including to:</p>
            <ul>
              <li>Provide, operate, and maintain our website</li>
              <li>Improve, personalize, and expand our website</li>
              <li>Understand and analyze how you use our website</li>
              <li>Develop new products, services, features, and functionality</li>
              <li>Communicate with you for customer service and updates</li>
              <li>Send you emails and notifications</li>
              <li>Find and prevent fraud</li>
            </ul>

            <h2>Cookies and Web Beacons</h2>
            <p>
              Like any other website, we use 'cookies'. These cookies are used to store information including visitors'
              preferences, and the pages on the website that the visitor accessed or visited. The information is used
              to optimize the users' experience by customizing our web page content based on visitors' browser type
              and/or other information.
            </p>

            <h2>Google AdSense</h2>
            <p>
              We use Google AdSense advertising on our website. Google's use of advertising cookies enables it and its
              partners to serve ads to our users based on their visit to our site and/or other sites on the Internet.
            </p>
            <p>
              Users may opt out of personalized advertising by visiting{" "}
              <a href="https://www.google.com/settings/ads" target="_blank" rel="noopener noreferrer">
                Google Ads Settings
              </a>
              .
            </p>

            <h2>Third-Party Privacy Policies</h2>
            <p>
              Our Privacy Policy does not apply to other advertisers or websites. Thus, we are advising you to consult
              the respective Privacy Policies of these third-party ad servers for more detailed information.
            </p>

            <h2>Children's Information</h2>
            <p>
              We do not knowingly collect any Personal Identifiable Information from children under the age of 13. If
              you think that your child provided this kind of information on our website, we strongly encourage you to
              contact us immediately and we will do our best efforts to promptly remove such information from our records.
            </p>

            <h2>Your Data Protection Rights</h2>
            <p>You have the following data protection rights:</p>
            <ul>
              <li>The right to access – You have the right to request copies of your personal data.</li>
              <li>The right to rectification – You have the right to request that we correct any information you believe is inaccurate.</li>
              <li>The right to erasure – You have the right to request that we erase your personal data, under certain conditions.</li>
              <li>The right to restrict processing – You have the right to request that we restrict the processing of your personal data, under certain conditions.</li>
              <li>The right to object to processing – You have the right to object to our processing of your personal data, under certain conditions.</li>
              <li>The right to data portability – You have the right to request that we transfer the data that we have collected to another organization, or directly to you, under certain conditions.</li>
            </ul>

            <h2>Contact Us</h2>
            <p>
              If you have any questions about this Privacy Policy, please contact us through our contact page.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PrivacyPage;