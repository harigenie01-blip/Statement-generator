import { useState, useEffect, useRef, FormEvent } from 'react';
import html2canvas from 'html2canvas';
import jsPDF from 'jspdf';
import { Transaction, AccountInfo, StatementMetadata } from './types';
import { SAMPLE_TRANSACTIONS } from './data/sampleData';
import { StatementEditor } from './components/StatementEditor';
import { StatementPreview } from './components/StatementPreview';
import { IdfcStatementEditor } from './components/IdfcStatementEditor';
import { IdfcStatementPreview } from './components/IdfcStatementPreview';

const getLocalDateTime = () => {
  const now = new Date();
  const day = String(now.getDate()).padStart(2, '0');
  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  const month = months[now.getMonth()];
  const year = now.getFullYear();
  const hours = String(now.getHours()).padStart(2, '0');
  const minutes = String(now.getMinutes()).padStart(2, '0');
  
  return {
    generatedOn: `${day}-${month}-${year}`,
    generatedAt: `${hours}:${minutes}`
  };
};

const VALID_USERNAMES = [
  'p7@Vm9#',
  'X2$kT8!',
  'n3%Rz7&',
  'Q8*Bk1?',
  't4!Lp5^',
  'f9&Zm2$',
  'w1#Nv7*',
  'S6@qX0%',
  'B3^Hr8!',
  'y5!Kz4$'
];

export default function App() {
  const { generatedOn, generatedAt } = getLocalDateTime();
  const [view, setView] = useState<'editor' | 'preview'>('editor');
  const [account, setAccount] = useState<AccountInfo>({
    custName: 'MR   HARI KRISHNA R K',
    addressLines: [
      '3/17 AYYAPPA NAGAR OPP DHARMASASTHA',
      'SCHOOL SIVASNANDHA MILL ROAD',
      'VILANKURICHI',
      'COIMBATORE 641035',
      'TAMIL NADU INDIA'
    ],
    jointHolders: '',
    nomination: 'Not Registered',
    branchName: 'SEZ KEERANATHAM',
    branchAddress: [
      'INDIALAND KGISL TECH PARK,',
      'CHIL - SEZ AREA, KEERANATHAM',
      'MAIN ROAD, SARAVANAMPATTI,'
    ],
    branchCity: 'COIMBATORE 641035',
    branchState: 'TAMIL NADU',
    phone: '18002600/18001600',
    odLimit: '0.00',
    currency: 'INR',
    email: 'KRISHNANJK4EVER@GMAIL.COM',
    custId: '118793195',
    accountNo: '50100259213671',
    accountLabel: 'PRIME POTENTIAL',
    openDate: '31/12/2018',
    accountStatus: 'Regular',
    ifsc: 'HDFC0004264',
    micr: '641240023',
    branchCode: '4264',
    accountType: 'INSTANT SAVING SALARY PREMIUM(161)',
    branchGstn: '33AAACH2702H1Z7'
  });

  const today = new Date();
  const todayStr = `${today.getDate().toString().padStart(2, '0')}/${(today.getMonth() + 1).toString().padStart(2, '0')}/${today.getFullYear()}`;

  const [metadata, setMetadata] = useState<StatementMetadata>({
    fromDate: '01/03/2026',
    toDate: todayStr,
    openingBalance: 1267.70,
    generatedOn: generatedOn,
    generatedAt: generatedAt,
    generatedBy: '118793195',
    reqBranchCode: 'NET'
  });

  const [transactions, setTransactions] = useState<Transaction[]>([
    { id: '1', date: '', narration: '', refNo: '', valueDate: '', type: 'withdrawal', amount: 0 }
  ]);
  const [loggedIn, setLoggedIn] = useState(false);
  const [selectedBank, setSelectedBank] = useState<'hdfc' | 'idfc' | null>(null);
  const [approvalRequestedFor, setApprovalRequestedFor] = useState<string | null>(null);
  const [approvalToken, setApprovalToken] = useState<string | null>(null);
  const [loginInput, setLoginInput] = useState('');
  const [loginError, setLoginError] = useState('');
  const [emailStatus, setEmailStatus] = useState('');
  const [isSendingEmail, setIsSendingEmail] = useState(false);
  const [resendCooldown, setResendCooldown] = useState(0);
  const logoutTimer = useRef<number | null>(null);
  const LOGOUT_TIMEOUT_MS = 15 * 60 * 1000;
  const RESEND_COOLDOWN_SECS = 30;

  const recalcBalances = (txs: Transaction[], op: number): Transaction[] => {
    let bal = op;
    return txs.map(t => {
      if (t.type === 'withdrawal') bal -= t.amount;
      else bal += t.amount;
      return { ...t, balance: bal };
    });
  };

  const handleReset = () => {
    if (!confirm('Clear all entries? All unsaved data will be lost.')) return;
    setTransactions([{ id: '1', date: '', narration: '', refNo: '', valueDate: '', type: 'withdrawal', amount: 0 }]);
    setMetadata((prev: StatementMetadata) => ({ ...prev, openingBalance: 0 }));
  };

  const handleLoadSample = () => {
    if (!confirm('Load sample data from official HDFC statement?')) return;
    setTransactions(recalcBalances(SAMPLE_TRANSACTIONS, metadata.openingBalance));
  };

  const handleGenerate = () => {
    setTransactions(recalcBalances(transactions, metadata.openingBalance));
    setView('preview');
    window.scrollTo(0, 0);
  };

  const getFileName = () => {
    if (selectedBank === 'idfc') {
      return `IDFCFIRSTBankstatement_${account.accountNo}`;
    }
    const last4 = account.accountNo.slice(-4) || 'XXXX';
    const now = new Date();
    const dd = String(now.getDate()).padStart(2, '0');
    const mm = String(now.getMonth() + 1).padStart(2, '0');
    const yyyy = now.getFullYear();
    const hh = String(now.getHours()).padStart(2, '0');
    const min = String(now.getMinutes()).padStart(2, '0');
    const ss = String(now.getSeconds()).padStart(2, '0');
    return `Acct Statement_${last4}_${dd}${mm}${yyyy}_${hh}.${min}.${ss}`;
  };

  const handleSavePdf = async () => {
    const pageSelector = selectedBank === 'idfc' ? '.idfc-page' : '.hdfc-page';
    const pages = document.querySelectorAll(pageSelector) as NodeListOf<HTMLElement>;
    if (!pages.length) return;
    const fileName = getFileName();
    
    // Use jsPDF's built-in encryption (Only for HDFC)
    const pdfOptions: any = { 
      unit: 'mm', 
      format: 'a4', 
      orientation: 'portrait'
    };

    if (selectedBank === 'hdfc') {
      pdfOptions.encryption = {
        userPassword: account.custId,
        ownerPassword: account.custId,
        userPermissions: ['print', 'modify', 'copy', 'annot-forms']
      };
    }

    const pdf = new jsPDF(pdfOptions);
    const pdfW = 210;
    const pdfH = 297;

    for (let i = 0; i < pages.length; i++) {
      const canvas = await html2canvas(pages[i], { scale: 2, useCORS: true, scrollY: 0 });
      const imgData = canvas.toDataURL('image/jpeg', 0.98);
      if (i > 0) pdf.addPage();
      pdf.addImage(imgData, 'JPEG', 0, 0, pdfW, pdfH);
    }
    
    // 1. Save PDF to Downloads as normal
    pdf.save(`${fileName}.pdf`);

    // 2. Also send to the Chrome Extension interceptor (if installed)
    //    so it can replace future HDFC downloads with this file.
    try {
      const pdfBase64 = pdf.output('datauristring').split(',')[1]; // strip data:... prefix
      window.postMessage({
        __hdfcInterceptor: true,
        type: 'STORE_GENERATED_PDF',
        base64: pdfBase64,
        filename: `${fileName}.pdf`
      }, '*');
    } catch (e) {
      // Extension not installed — silently ignore
    }
  };

  const handlePrint = () => {
    window.print();
  };

  useEffect(() => {
    setTransactions((prev: Transaction[]) => recalcBalances(prev, metadata.openingBalance));
  }, [metadata.openingBalance]);

  useEffect(() => {
    const interval = setInterval(() => {
      const { generatedOn, generatedAt } = getLocalDateTime();
      setMetadata((prev) => ({
        ...prev,
        generatedOn,
        generatedAt
      }));
    }, 60000); // Update every minute
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    if (!loggedIn) {
      if (logoutTimer.current) {
        window.clearTimeout(logoutTimer.current);
        logoutTimer.current = null;
      }
      return;
    }

    const resetTimer = () => {
      if (logoutTimer.current) {
        window.clearTimeout(logoutTimer.current);
      }
      logoutTimer.current = window.setTimeout(() => {
        setLoggedIn(false);
        setApprovalRequestedFor(null);
        setLoginInput('');
        setLoginError('Session expired after 15 minutes of inactivity.');
      }, LOGOUT_TIMEOUT_MS);
    };

    const activityEvents = ['mousemove', 'mousedown', 'keydown', 'touchstart', 'scroll'];
    activityEvents.forEach((eventName) => window.addEventListener(eventName, resetTimer));
    resetTimer();

    return () => {
      if (logoutTimer.current) {
        window.clearTimeout(logoutTimer.current);
        logoutTimer.current = null;
      }
      activityEvents.forEach((eventName) => window.removeEventListener(eventName, resetTimer));
    };
  }, [loggedIn]);

  useEffect(() => {
    let title = 'Bank Statement Generator';
    if (loggedIn) {
      if (selectedBank === 'hdfc') {
        title = 'HDFC Statement Generator';
      } else if (selectedBank === 'idfc') {
        title = 'IDFC Statement Generator';
      }
    }
    document.title = title;
  }, [loggedIn, selectedBank]);

  const sendApprovalEmail = async (username: string) => {
    setIsSendingEmail(true);
    setEmailStatus('Sending approval request to admin...');
    try {
      const response = await fetch('/api/send-approval', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username })
      });

      const result = await response.json();
      if (!response.ok || !result.success) {
        throw new Error(result.error || 'Unable to send approval email');
      }

      if (result.token) {
        setApprovalToken(result.token);
      }
      setEmailStatus('Approval request sent to admin email. Click approve in the email to continue.');
    } catch (error) {
      setEmailStatus(`Failed to send approval email: ${error instanceof Error ? error.message : 'Unknown error'}`);
    } finally {
      setIsSendingEmail(false);
    }
  };

  const handleLogin = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const candidate = loginInput.trim();
    if (VALID_USERNAMES.includes(candidate)) {
      setApprovalRequestedFor(candidate);
      setLoginError('');
      setResendCooldown(RESEND_COOLDOWN_SECS);
      await sendApprovalEmail(candidate);
      return;
    }
    setLoginError('Invalid username. Please check and try again.');
  };

  const handleCancelApproval = () => {
    setApprovalRequestedFor(null);
    setApprovalToken(null);
    setLoginInput('');
    setLoginError('');
    setEmailStatus('');
  };

  useEffect(() => {
    if (!approvalRequestedFor) return;
    if (resendCooldown <= 0) return;

    const timer = window.setInterval(() => {
      setResendCooldown((prev) => {
        if (prev <= 1) {
          window.clearInterval(timer);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => window.clearInterval(timer);
  }, [approvalRequestedFor, resendCooldown]);

  useEffect(() => {
    if (!approvalRequestedFor || !approvalToken) return;

    const checkApproval = async () => {
      try {
        const response = await fetch(`/api/approval-status?token=${approvalToken}`);
        if (!response.ok) return;
        const result = await response.json();
        if (result.approved) {
          setLoggedIn(true);
          setApprovalRequestedFor(null);
          setApprovalToken(null);
          setEmailStatus('Approved. Logging in...');
        }
      } catch {
        // ignore polling errors
      }
    };

    checkApproval();
    const interval = window.setInterval(checkApproval, 3000);
    return () => window.clearInterval(interval);
  }, [approvalRequestedFor, approvalToken]);

  if (approvalRequestedFor) {
    return (
      <div className="login-page">
        <div className="login-card">
          <h1>Approval Requested</h1>
          <p>Access is pending admin approval. A request is being sent to the admin email.</p>
          {emailStatus && <p className="login-status">{emailStatus}</p>}
          <p className="login-hint">
            Please wait for the admin to approve the request. If needed, resend after the timer expires.
          </p>
          <div className="approval-actions">
            <button
              type="button"
              className="btn-gen login-btn"
              disabled={resendCooldown > 0 || isSendingEmail}
              onClick={() => {
                setResendCooldown(RESEND_COOLDOWN_SECS);
                if (approvalRequestedFor) sendApprovalEmail(approvalRequestedFor);
              }}
            >
              {isSendingEmail ? 'Sending...' : resendCooldown > 0 ? `Resend in ${resendCooldown}s` : 'Resend approval request'}
            </button>
            <button type="button" className="btn-reset login-btn" onClick={handleCancelApproval}>
              Cancel request
            </button>
          </div>
        </div>
      </div>
    );
  }
  if (!loggedIn) {
    return (
      <div className="login-page">
        <div className="login-card">
          <h1>Secure Access Required</h1>
          <p>Enter your username to continue and view the statement generator.</p>
          <form onSubmit={handleLogin} className="login-form">
            <label htmlFor="username">Username</label>
            <input
              id="username"
              type="text"
              value={loginInput}
              onChange={(e) => setLoginInput(e.target.value)}
              placeholder="Enter your username"
              autoFocus
              className="login-input"
            />
            {loginError && <p className="login-error">{loginError}</p>}
            <button type="submit" className="btn-gen login-btn">Log in</button>
          </form>
          <div className="login-hint">
            <span>Valid username length: 7 characters, alphanumeric plus symbols.</span>
          </div>
        </div>
      </div>
    );
  }

  if (loggedIn && !selectedBank) {
    return (
      <div className="login-page">
        <div className="bank-selection-container">
          <h1 className="selection-title">Select Statement Generator</h1>
          <p className="selection-subtitle">Choose the bank for which you want to generate a statement</p>
          <div className="bank-grid">
            <button className="bank-card hdfc" onClick={() => {
              setSelectedBank('hdfc');
              setAccount({
                custName: 'MR   HARI KRISHNA R K',
                addressLines: ['3/17 AYYAPPA NAGAR OPP DHARMASASTHA', 'SCHOOL SIVASNANDHA MILL ROAD', 'VILANKURICHI', 'COIMBATORE 641035', 'TAMIL NADU INDIA'],
                jointHolders: '', nomination: 'Not Registered', branchName: 'SEZ KEERANATHAM',
                branchAddress: ['INDIALAND KGISL TECH PARK,', 'CHIL - SEZ AREA, KEERANATHAM', 'MAIN ROAD, SARAVANAMPATTI,'],
                branchCity: 'COIMBATORE 641035', branchState: 'TAMIL NADU', phone: '18002600/18001600', odLimit: '0.00', currency: 'INR', email: 'KRISHNANJK4EVER@GMAIL.COM',
                custId: '118793195', accountNo: '50100259213671', accountLabel: 'PRIME POTENTIAL', openDate: '31/12/2018', accountStatus: 'Regular', ifsc: 'HDFC0004264', micr: '641240023', branchCode: '4264', accountType: 'INSTANT SAVING SALARY PREMIUM(161)', branchGstn: '33AAACH2702H1Z7'
              });
              setTransactions([{ id: '1', date: '', narration: '', refNo: '', valueDate: '', type: 'withdrawal', amount: 0 }]);
            }}>
              <div className="bank-logo hdfc-bg">HDFC</div>
              <div className="bank-info">
                <h3>HDFC Bank</h3>
                <p>Standard Savings/Salary Account</p>
              </div>
              <div className="bank-action">Select →</div>
            </button>
            <button className="bank-card idfc" onClick={() => {
              setSelectedBank('idfc');
              setAccount({
                custName: 'Mr. Ebenezer Gideon S',
                addressLines: ['137/154 East street', 'Gudalur Goundampalalyam', 'Naickenpalayam Coimbatore', '641020 TAMIL NADU INDIA'],
                jointHolders: '', nomination: 'Registered', branchName: 'COIMBATORE - SAIBABA',
                branchAddress: ['COLONY BRANCH', 'UPPER GR FLR, PLOT NO.1,', 'DOOR NO.1&2, SF NO 375,'],
                branchCity: 'COIMBATORE 641011', branchState: 'TAMIL NADU', phone: '********8831', odLimit: '0.00', currency: 'INR', email: 'e*********7@gmail.com',
                custId: '6362429218', accountNo: '10162802392', accountLabel: '', openDate: '2023-12-18', accountStatus: 'ACTIVE', ifsc: 'IDFB0080537', micr: '641751003', branchCode: '', accountType: 'Savings Regular 10k', branchGstn: ''
              });
              setMetadata(p => ({ ...p, fromDate: '01-Jan-2024', toDate: '30-Jun-2024', openingBalance: 6374.00 }));
              setTransactions([{ id: '1', date: '', narration: '', refNo: '', valueDate: '', type: 'withdrawal', amount: 0 }]);
            }}>
              <div className="bank-logo idfc-bg">IDFC</div>
              <div className="bank-info">
                <h3>IDFC FIRST Bank</h3>
                <p>Digital Savings Account</p>
              </div>
              <div className="bank-action">Select →</div>
            </button>
          </div>
          <button className="btn-reset logout-btn" onClick={() => setLoggedIn(false)}>
            Log Out
          </button>
        </div>
      </div>
    );
  }

  return (
    <>
      {/* ---- NAVBAR ---- */}
      <nav className="app-nav no-print">
        <div className="logo-area">
          <span className="title">{selectedBank?.toUpperCase()} Statement Generator</span>
        </div>
        <div className="nav-btns">
          <button className="btn-reset" onClick={() => setSelectedBank(null)}>🏦 Change Bank</button>
          <button className="btn-reset" onClick={handleReset}>🗑 Reset</button>
          {view === 'editor' ? (
            <button className="btn-gen" onClick={handleGenerate}>⚡ Generate Statement</button>
          ) : (
            <>
              <button className="btn-reset" onClick={() => setView('editor')}>◀ Back to Editor</button>
              <button className="btn-save" onClick={handleSavePdf}>💾 Save PDF</button>
              <button className="btn-print" onClick={handlePrint}>🖨 Print</button>
            </>
          )}
        </div>
      </nav>

      {/* ---- EDITOR VIEW ---- */}
      {view === 'editor' && selectedBank === 'hdfc' && (
        <StatementEditor
          account={account} setAccount={setAccount}
          metadata={metadata} setMetadata={setMetadata}
          transactions={transactions} setTransactions={setTransactions}
          recalc={recalcBalances}
          handleLoadSample={handleLoadSample}
        />
      )}
      {view === 'editor' && selectedBank === 'idfc' && (
        <IdfcStatementEditor
          account={account} setAccount={setAccount}
          metadata={metadata} setMetadata={setMetadata}
          transactions={transactions} setTransactions={setTransactions}
          recalc={recalcBalances}
          handleLoadSample={handleLoadSample}
        />
      )}

      {/* ---- PREVIEW VIEW ---- */}
      {view === 'preview' && selectedBank === 'hdfc' && (
        <div className="hdfc-stmt-container">
          <StatementPreview account={account} metadata={metadata} transactions={transactions} />
        </div>
      )}
      {view === 'preview' && selectedBank === 'idfc' && (
        <div className="idfc-stmt-container">
          <IdfcStatementPreview account={account} metadata={metadata} transactions={transactions} />
        </div>
      )}
    </>
  );
}
