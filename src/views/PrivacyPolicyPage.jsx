import React from 'react';
import { ArrowLeft, Shield, Eye, Database, UserCheck, Share2, Clock, Bell, Lock, FileText, Globe, Settings } from 'lucide-react';

const PrivacyPolicyPage = () => {
  const effectiveDate = 'April 1, 2026';
  const lastUpdated = 'April 11, 2026';

  const sections = [
    {
      id: 'overview',
      icon: Eye,
      title: '1. Overview',
      content: `Kerala Logistics Pvt. Ltd. ("Company", "we", "us", or "our") operates the Ziptruck logistics platform ("Platform"). This Privacy Policy describes how we collect, use, store, share, and protect your personal information when you use our Platform.\n\nThis policy applies to all users of the Platform, including freight brokers, transporters, drivers, shippers, and administrative personnel. We are committed to protecting your privacy and ensuring the security of your personal data in compliance with the Information Technology Act, 2000, and the Digital Personal Data Protection Act, 2023.`
    },
    {
      id: 'collection',
      icon: Database,
      title: '2. Information We Collect',
      content: `We collect the following categories of information:\n\n**Account Information**\n• Full name, email address, and phone number\n• Business name, GST number, and PAN\n• Role type (Broker, Transporter, Driver)\n• Password (stored in encrypted form)\n\n**Identity & Verification Documents**\n• Government-issued ID (Aadhaar, PAN Card, Voter ID)\n• Driving license and vehicle registration\n• Business incorporation documents\n• Bank account details for payment processing\n\n**Operational Data**\n• Trip details, routes, and delivery records\n• GPS location data during active trips\n• Load information and freight documentation\n• Communication logs within the Platform\n\n**Technical Data**\n• Device information, IP address, browser type\n• Usage patterns and feature interaction data\n• Cookies and similar tracking technologies\n• Error logs and performance metrics`
    },
    {
      id: 'usage',
      icon: Settings,
      title: '3. How We Use Your Information',
      content: `We use your information for the following purposes:\n\n• **Service Delivery**: To operate the Platform, process trips, and facilitate payments.\n• **Identity Verification**: To complete KYC checks and prevent fraud.\n• **Communication**: To send service updates, alerts, and important notifications.\n• **Analytics**: To analyze usage patterns and improve the Platform experience.\n• **Legal Compliance**: To comply with applicable laws, regulations, and legal processes.\n• **Safety & Security**: To detect, prevent, and respond to fraud, abuse, and security threats.\n• **Dispute Resolution**: To investigate and resolve disputes between users.\n• **Marketing**: To send promotional communications (with your consent, where required).`
    },
    {
      id: 'sharing',
      icon: Share2,
      title: '4. Information Sharing',
      content: `We may share your information with:\n\n• **Other Platform Users**: Limited information necessary for trip coordination (e.g., driver name and phone number shared with the broker for an active trip).\n• **Service Providers**: Third-party vendors who assist in payment processing, cloud hosting, analytics, and customer support.\n• **Government Authorities**: When required by law, court order, or government regulation.\n• **Business Partners**: Insurance providers and vehicle tracking service providers, as necessary for service delivery.\n• **Corporate Transactions**: In connection with mergers, acquisitions, or asset sales.\n\nWe do not sell your personal information to third parties for marketing purposes. All third-party service providers are contractually bound to protect your data.`
    },
    {
      id: 'storage',
      icon: Lock,
      title: '5. Data Storage & Security',
      content: `• Your data is stored on secure servers hosted by AWS in the Mumbai (ap-south-1) region.\n• We implement industry-standard security measures including AES-256 encryption at rest and TLS 1.3 for data in transit.\n• Access to personal data is restricted to authorized personnel on a need-to-know basis.\n• We conduct regular security audits and vulnerability assessments.\n• Passwords are hashed using bcrypt with appropriate salt rounds.\n• We maintain comprehensive access logs and intrusion detection systems.\n\nWhile we strive to protect your information, no method of electronic storage or transmission is 100% secure. We cannot guarantee absolute security.`
    },
    {
      id: 'retention',
      icon: Clock,
      title: '6. Data Retention',
      content: `We retain your personal data for as long as necessary to:\n\n• Provide our services and maintain your account.\n• Comply with legal obligations (tax records: 8 years; trip records: 5 years).\n• Resolve disputes and enforce our agreements.\n• Maintain backup systems for disaster recovery.\n\nUpon account deletion request, we will:\n• Delete or anonymize your personal data within 90 days.\n• Retain legally required records in compliance with applicable law.\n• Remove your data from active systems and marketing databases immediately.`
    },
    {
      id: 'rights',
      icon: UserCheck,
      title: '7. Your Rights',
      content: `Under applicable data protection laws, you have the right to:\n\n• **Access**: Request a copy of the personal data we hold about you.\n• **Correction**: Request correction of inaccurate or incomplete data.\n• **Deletion**: Request deletion of your personal data (subject to legal retention requirements).\n• **Portability**: Request your data in a structured, machine-readable format.\n• **Objection**: Object to processing of your personal data for specific purposes.\n• **Withdraw Consent**: Withdraw previously given consent for data processing.\n• **Complaint**: Lodge a complaint with the relevant data protection authority.\n\nTo exercise these rights, contact our Data Protection Officer at privacy@ziptruck.in. We will respond to your request within 30 days.`
    },
    {
      id: 'cookies',
      icon: Globe,
      title: '8. Cookies & Tracking',
      content: `We use cookies and similar technologies for:\n\n• **Essential Cookies**: Required for Platform functionality (session management, authentication).\n• **Analytics Cookies**: To understand usage patterns and improve the Platform.\n• **Preference Cookies**: To remember your settings and preferences.\n\nYou can manage cookie preferences through your browser settings. Note that disabling essential cookies may impair Platform functionality.\n\nWe do not use third-party advertising cookies on the Platform.`
    },
    {
      id: 'notifications',
      icon: Bell,
      title: '9. Communication Preferences',
      content: `We may send you:\n\n• **Transactional Messages**: Trip updates, payment confirmations, and security alerts. These are essential and cannot be opted out of.\n• **Service Updates**: Important changes to the Platform, policies, or features.\n• **Promotional Messages**: Marketing communications about new features or offers (opt-in required).\n\nYou can manage your communication preferences in your account settings or by contacting support@ziptruck.in.`
    },
    {
      id: 'changes',
      icon: FileText,
      title: '10. Changes to This Policy',
      content: `We may update this Privacy Policy from time to time. When we make material changes:\n\n• We will notify you via email or in-app notification.\n• We will update the "Last Updated" date at the top of this policy.\n• We will provide a summary of key changes.\n• Continued use of the Platform after changes constitutes acceptance of the updated policy.\n\nWe encourage you to review this policy periodically.`
    }
  ];

  return (
    <div style={{
      minHeight: '100vh',
      background: 'linear-gradient(180deg, #f8fafc 0%, #ffffff 100%)',
      fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif'
    }}>
      {/* Header Bar */}
      <div style={{
        position: 'sticky', top: 0, zIndex: 10,
        backgroundColor: 'rgba(255,255,255,0.92)', backdropFilter: 'blur(12px)',
        borderBottom: '1px solid #e5e7eb',
        padding: '16px 0'
      }}>
        <div style={{ maxWidth: '800px', margin: '0 auto', padding: '0 24px', display: 'flex', alignItems: 'center', gap: '16px' }}>
          <button
            onClick={() => window.close()}
            style={{
              width: '36px', height: '36px', borderRadius: '10px',
              border: '1px solid #e5e7eb', backgroundColor: '#fff',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              cursor: 'pointer', color: '#6b7280', transition: 'all 0.2s'
            }}
            onMouseOver={e => { e.currentTarget.style.borderColor = '#3b82f6'; e.currentTarget.style.color = '#3b82f6'; }}
            onMouseOut={e => { e.currentTarget.style.borderColor = '#e5e7eb'; e.currentTarget.style.color = '#6b7280'; }}
          >
            <ArrowLeft size={16} />
          </button>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <div style={{ width: '28px', height: '28px', borderRadius: '8px', backgroundColor: '#f0fdf4', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <Shield size={14} color="#16a34a" />
            </div>
            <span style={{ fontSize: '14px', fontWeight: '600', color: '#111827' }}>Privacy Policy</span>
          </div>
          <div style={{ marginLeft: 'auto', fontSize: '11px', color: '#9ca3af' }}>
            Ziptruck by Kerala Logistics Pvt. Ltd.
          </div>
        </div>
      </div>

      {/* Content */}
      <div style={{ maxWidth: '800px', margin: '0 auto', padding: '48px 24px 80px' }}>
        {/* Hero */}
        <div style={{ marginBottom: '48px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '14px', marginBottom: '16px' }}>
            <div style={{
              width: '48px', height: '48px', borderRadius: '14px',
              background: 'linear-gradient(135deg, #16a34a, #15803d)',
              display: 'flex', alignItems: 'center', justifyContent: 'center'
            }}>
              <Shield size={22} color="#ffffff" />
            </div>
            <div>
              <h1 style={{ fontSize: '32px', fontWeight: '700', color: '#111827', margin: 0, letterSpacing: '-0.5px' }}>
                Privacy Policy
              </h1>
              <p style={{ fontSize: '14px', color: '#6b7280', margin: '4px 0 0' }}>
                Ziptruck Logistics Platform
              </p>
            </div>
          </div>
          <div style={{ display: 'flex', gap: '24px', fontSize: '12px', color: '#9ca3af', marginTop: '20px' }}>
            <span>Effective: <strong style={{ color: '#6b7280' }}>{effectiveDate}</strong></span>
            <span>Last Updated: <strong style={{ color: '#6b7280' }}>{lastUpdated}</strong></span>
          </div>
          <div style={{
            marginTop: '24px', padding: '16px 20px',
            backgroundColor: '#f0fdf4', borderRadius: '12px',
            border: '1px solid #dcfce7',
            fontSize: '13px', color: '#166534', lineHeight: '1.7'
          }}>
            Your privacy is important to us. This Privacy Policy explains how Ziptruck collects, 
            uses, and protects your personal information. We are committed to transparency and 
            giving you control over your data.
          </div>
        </div>

        {/* Table of Contents */}
        <div style={{
          marginBottom: '48px', padding: '24px',
          backgroundColor: '#f8fafc', borderRadius: '14px',
          border: '1px solid #f1f5f9'
        }}>
          <div style={{ fontSize: '11px', fontWeight: '700', color: '#94a3b8', textTransform: 'uppercase', letterSpacing: '0.8px', marginBottom: '16px' }}>
            Table of Contents
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px' }}>
            {sections.map(s => (
              <a key={s.id} href={`#${s.id}`} style={{
                fontSize: '13px', color: '#16a34a', textDecoration: 'none',
                padding: '6px 0', transition: 'color 0.2s'
              }}
                onMouseOver={e => e.currentTarget.style.color = '#15803d'}
                onMouseOut={e => e.currentTarget.style.color = '#16a34a'}
              >
                {s.title}
              </a>
            ))}
          </div>
        </div>

        {/* Sections */}
        {sections.map((section) => {
          const Icon = section.icon;
          return (
            <div key={section.id} id={section.id} style={{
              marginBottom: '36px', padding: '28px 32px',
              backgroundColor: '#ffffff', borderRadius: '14px',
              border: '1px solid #f1f5f9',
              boxShadow: '0 1px 3px rgba(0,0,0,0.04)'
            }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '20px' }}>
                <div style={{
                  width: '36px', height: '36px', borderRadius: '10px',
                  backgroundColor: '#f0fdf4',
                  display: 'flex', alignItems: 'center', justifyContent: 'center'
                }}>
                  <Icon size={16} color="#16a34a" />
                </div>
                <h2 style={{ fontSize: '18px', fontWeight: '600', color: '#111827', margin: 0 }}>
                  {section.title}
                </h2>
              </div>
              <div style={{
                fontSize: '14px', color: '#4b5563', lineHeight: '1.8',
                whiteSpace: 'pre-line'
              }}>
                {section.content.split(/(\*\*[^*]+\*\*)/).map((part, i) => {
                  if (part.startsWith('**') && part.endsWith('**')) {
                    return <strong key={i} style={{ color: '#111827' }}>{part.slice(2, -2)}</strong>;
                  }
                  return part;
                })}
              </div>
            </div>
          );
        })}

        {/* Data Protection Officer */}
        <div style={{
          marginTop: '48px', padding: '28px 32px',
          background: 'linear-gradient(135deg, #14532d, #166534)',
          borderRadius: '16px', color: '#ffffff'
        }}>
          <h3 style={{ fontSize: '18px', fontWeight: '600', margin: '0 0 12px' }}>Data Protection Officer</h3>
          <p style={{ fontSize: '13px', color: 'rgba(255,255,255,0.7)', lineHeight: '1.7', margin: 0 }}>
            For any privacy-related queries, data access requests, or concerns, please contact our Data Protection Officer at{' '}
            <a href="mailto:privacy@ziptruck.in" style={{ color: '#86efac', textDecoration: 'none' }}>privacy@ziptruck.in</a>.{' '}
            You may also write to us at: Kerala Logistics Pvt. Ltd., Infopark, Kakkanad, Kochi, Kerala 682030, India.
          </p>
        </div>

        {/* Footer */}
        <div style={{
          marginTop: '48px', textAlign: 'center',
          fontSize: '11px', color: '#9ca3af',
          display: 'flex', justifyContent: 'center', gap: '16px'
        }}>
          <span>© 2026 Ziptruck by Kerala Logistics Pvt. Ltd.</span>
          <span>All Rights Reserved.</span>
        </div>
      </div>
    </div>
  );
};

export default PrivacyPolicyPage;
