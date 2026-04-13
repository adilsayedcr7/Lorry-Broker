import React from 'react';
import { ArrowLeft, Shield, FileText, Scale, AlertTriangle, CheckCircle, Globe, Lock, Users, Truck } from 'lucide-react';

const TermsOfServicePage = () => {
  const effectiveDate = 'April 1, 2026';
  const lastUpdated = 'April 11, 2026';

  const sections = [
    {
      id: 'acceptance',
      icon: CheckCircle,
      title: '1. Acceptance of Terms',
      content: `By accessing or using the Ziptruck platform ("Platform"), operated by Kerala Logistics Pvt. Ltd. ("Company", "we", "us", or "our"), you agree to be bound by these Terms of Service ("Terms"). If you do not agree to these Terms, you must not access or use the Platform.\n\nThese Terms apply to all users of the Platform, including but not limited to freight brokers, transporters, drivers, shippers, and administrative users. Your continued use of the Platform constitutes acceptance of any updates or amendments to these Terms.`
    },
    {
      id: 'definitions',
      icon: FileText,
      title: '2. Definitions',
      content: `• "Platform" refers to the Ziptruck web application, mobile applications, APIs, and all associated services.\n• "User" refers to any individual or entity that registers for, accesses, or uses the Platform.\n• "Broker" refers to a registered freight broker who lists loads and connects shippers with transporters.\n• "Transporter" refers to fleet owners or logistics companies that provide trucking services.\n• "Driver" refers to individual truck drivers operating under a transporter or independently.\n• "Trip" refers to a freight movement from origin to destination as booked through the Platform.\n• "Wallet" refers to the digital payment account maintained within the Platform for each User.`
    },
    {
      id: 'eligibility',
      icon: Users,
      title: '3. Eligibility & Registration',
      content: `To use the Platform, you must:\n\n• Be at least 18 years of age.\n• Have the legal authority to enter into binding contracts.\n• Provide accurate, current, and complete registration information.\n• Maintain and promptly update your registration data to keep it accurate and current.\n• Complete KYC (Know Your Customer) verification as required by applicable law.\n\nYou are responsible for safeguarding your account credentials and for all activities that occur under your account. You agree to notify us immediately of any unauthorized use of your account.`
    },
    {
      id: 'services',
      icon: Truck,
      title: '4. Platform Services',
      content: `Ziptruck provides the following services:\n\n• Load Matching: Connecting shippers and brokers with available transporters and drivers.\n• Trip Management: End-to-end tracking, documentation, and status updates for freight movements.\n• Digital Payments: Wallet-based payment processing, invoicing, and settlement.\n• Document Management: Digital storage and verification of permits, insurance, and compliance documents.\n• Analytics & Reporting: Business intelligence dashboards for operational insights.\n• KYC Verification: Identity and business verification for regulatory compliance.\n\nWe reserve the right to modify, suspend, or discontinue any part of the Platform at any time with reasonable notice.`
    },
    {
      id: 'obligations',
      icon: Scale,
      title: '5. User Obligations',
      content: `As a user of the Platform, you agree to:\n\n• Comply with all applicable laws, including transportation regulations, tax laws, and labor laws.\n• Maintain valid licenses, permits, and insurance as required for your operations.\n• Provide truthful information in all interactions on the Platform.\n• Not engage in fraudulent, deceptive, or misleading practices.\n• Not circumvent the Platform's payment system for trips booked through Ziptruck.\n• Not use the Platform for any unlawful purpose or in violation of these Terms.\n• Respond promptly to dispute resolution requests and cooperate in investigations.\n\nViolation of these obligations may result in suspension or termination of your account.`
    },
    {
      id: 'payments',
      icon: Globe,
      title: '6. Payments & Financial Terms',
      content: `• All payments for trips booked through the Platform must be processed through the Ziptruck payment system.\n• Platform fees and commissions are disclosed at the time of booking and are non-negotiable.\n• Wallet balances may be subject to minimum balance requirements.\n• Refunds are processed in accordance with our Refund Policy and are subject to verification.\n• We reserve the right to withhold payments pending investigation of disputes or policy violations.\n• Tax obligations, including GST and TDS, are the responsibility of the respective users as per Indian tax law.\n• Payment settlement cycles are as published on the Platform and may vary by user tier.`
    },
    {
      id: 'liability',
      icon: AlertTriangle,
      title: '7. Limitation of Liability',
      content: `To the maximum extent permitted by law:\n\n• The Platform is provided "as is" and "as available" without warranties of any kind.\n• We do not guarantee uninterrupted, secure, or error-free operation of the Platform.\n• We are not liable for indirect, incidental, special, consequential, or punitive damages.\n• Our total liability for any claim shall not exceed the fees paid by you in the preceding 12 months.\n• We are not responsible for the actions, omissions, or conduct of any user, transporter, or driver.\n• We do not guarantee the quality, safety, or legality of freight services arranged through the Platform.\n\nYou acknowledge that the logistics industry involves inherent risks and agree to assume such risks.`
    },
    {
      id: 'termination',
      icon: Lock,
      title: '8. Termination',
      content: `• Either party may terminate the account relationship at any time with written notice.\n• We may suspend or terminate your account immediately if you violate these Terms.\n• Upon termination, your right to use the Platform ceases immediately.\n• Outstanding financial obligations survive termination.\n• We may retain your data as required by law or for legitimate business purposes.\n• You may request data export prior to account termination, subject to our data retention policies.`
    },
    {
      id: 'governing',
      icon: Shield,
      title: '9. Governing Law & Disputes',
      content: `• These Terms are governed by the laws of India.\n• Any disputes arising from these Terms shall be subject to the exclusive jurisdiction of the courts in Kochi, Kerala.\n• Before initiating legal proceedings, parties agree to attempt resolution through the Platform's dispute resolution mechanism.\n• Arbitration may be pursued under the Arbitration and Conciliation Act, 1996, at the election of either party.\n• Class action lawsuits and class-wide arbitrations are not permitted under these Terms.`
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
            <div style={{ width: '28px', height: '28px', borderRadius: '8px', backgroundColor: '#eff6ff', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <FileText size={14} color="#3b82f6" />
            </div>
            <span style={{ fontSize: '14px', fontWeight: '600', color: '#111827' }}>Terms of Service</span>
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
              background: 'linear-gradient(135deg, #3b82f6, #1d4ed8)',
              display: 'flex', alignItems: 'center', justifyContent: 'center'
            }}>
              <FileText size={22} color="#ffffff" />
            </div>
            <div>
              <h1 style={{ fontSize: '32px', fontWeight: '700', color: '#111827', margin: 0, letterSpacing: '-0.5px' }}>
                Terms of Service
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
            backgroundColor: '#eff6ff', borderRadius: '12px',
            border: '1px solid #dbeafe',
            fontSize: '13px', color: '#1e40af', lineHeight: '1.7'
          }}>
            Please read these Terms of Service carefully before using the Ziptruck platform. 
            By creating an account or using our services, you acknowledge that you have read, 
            understood, and agree to be bound by these Terms.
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
                fontSize: '13px', color: '#3b82f6', textDecoration: 'none',
                padding: '6px 0', transition: 'color 0.2s'
              }}
                onMouseOver={e => e.currentTarget.style.color = '#1d4ed8'}
                onMouseOut={e => e.currentTarget.style.color = '#3b82f6'}
              >
                {s.title}
              </a>
            ))}
          </div>
        </div>

        {/* Sections */}
        {sections.map((section, idx) => {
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
                  backgroundColor: '#eff6ff',
                  display: 'flex', alignItems: 'center', justifyContent: 'center'
                }}>
                  <Icon size={16} color="#3b82f6" />
                </div>
                <h2 style={{ fontSize: '18px', fontWeight: '600', color: '#111827', margin: 0 }}>
                  {section.title}
                </h2>
              </div>
              <div style={{
                fontSize: '14px', color: '#4b5563', lineHeight: '1.8',
                whiteSpace: 'pre-line'
              }}>
                {section.content}
              </div>
            </div>
          );
        })}

        {/* Contact */}
        <div style={{
          marginTop: '48px', padding: '28px 32px',
          background: 'linear-gradient(135deg, #1e293b, #334155)',
          borderRadius: '16px', color: '#ffffff'
        }}>
          <h3 style={{ fontSize: '18px', fontWeight: '600', margin: '0 0 12px' }}>Questions About These Terms?</h3>
          <p style={{ fontSize: '13px', color: 'rgba(255,255,255,0.7)', lineHeight: '1.7', margin: 0 }}>
            If you have any questions about these Terms of Service, please contact our legal team at{' '}
            <a href="mailto:legal@ziptruck.in" style={{ color: '#60a5fa', textDecoration: 'none' }}>legal@ziptruck.in</a>{' '}
            or write to us at: Kerala Logistics Pvt. Ltd., Infopark, Kakkanad, Kochi, Kerala 682030, India.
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

export default TermsOfServicePage;
