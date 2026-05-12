import React from 'react';
import { AlertCircle } from 'lucide-react';

class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null, errorInfo: null };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true };
  }

  componentDidCatch(error, errorInfo) {
    this.setState({ error, errorInfo });
    console.error("ErrorBoundary caught an error", error, errorInfo);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', height: '100vh', backgroundColor: 'var(--bg-color)', padding: '20px', textAlign: 'center' }}>
          <div style={{ backgroundColor: 'var(--card-bg)', padding: '40px', borderRadius: '16px', border: '1px solid var(--border-medium)', boxShadow: 'var(--shadow-sm)', maxWidth: '500px' }}>
            <AlertCircle size={48} color="var(--semantic-error-text)" style={{ marginBottom: '20px' }} />
            <h1 style={{ fontSize: '24px', fontWeight: 'bold', color: 'var(--text-main)', marginBottom: '12px' }}>Something went wrong.</h1>
            <p style={{ fontSize: '15px', color: 'var(--text-muted)', marginBottom: '24px' }}>
              We've encountered an unexpected error. Please try refreshing the page or navigating back.
            </p>
            <button 
              onClick={() => { window.location.href = '/'; }} 
              style={{ padding: '12px 24px', backgroundColor: 'var(--primary-blue)', color: 'white', borderRadius: '8px', border: 'none', cursor: 'pointer', fontSize: '14px', fontWeight: '600' }}
            >
              Back to Home
            </button>
            
            {process.env.NODE_ENV !== 'production' && this.state.error && (
               <div style={{ marginTop: '30px', textAlign: 'left', padding: '16px', backgroundColor: '#fef2f2', borderRadius: '8px', border: '1px solid #fecaca', overflowX: 'auto' }}>
                  <p style={{ color: '#991b1b', fontSize: '13px', fontFamily: 'monospace', fontWeight: 'bold', margin: '0 0 8px 0' }}>{this.state.error.toString()}</p>
                  <pre style={{ color: '#991b1b', fontSize: '11px', fontFamily: 'monospace', margin: 0, whiteSpace: 'pre-wrap' }}>{this.state.errorInfo?.componentStack}</pre>
               </div>
            )}
          </div>
        </div>
      );
    }

    return this.props.children; 
  }
}

export default ErrorBoundary;
