import React from 'react';
import { Transaction, AccountInfo, StatementMetadata } from '../types';
import { IdfcLogo } from './IdfcLogo';

interface Props {
  account: AccountInfo;
  metadata: StatementMetadata;
  transactions: Transaction[];
}

export const IdfcStatementPreview: React.FC<Props> = ({ account, metadata, transactions }) => {
  const formatCurrency = (num: number) => {
    return new Intl.NumberFormat('en-IN', {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2
    }).format(num);
  };

  const totalDebit = transactions.reduce((sum, t) => t.type === 'withdrawal' ? sum + t.amount : sum, 0);
  const totalCredit = transactions.reduce((sum, t) => t.type === 'deposit' ? sum + t.amount : sum, 0);
  const closingBalance = transactions.length > 0 ? (transactions[transactions.length - 1].balance || 0) : metadata.openingBalance;

  // Split transactions into pages (approx 22 per page to match the screenshot density)
  const txPerPage = 22;
  const transactionPages = [];
  for (let i = 0; i < transactions.length; i += txPerPage) {
    transactionPages.push(transactions.slice(i, i + txPerPage));
  }
  if (transactionPages.length === 0) transactionPages.push([]);

  const totalPages = transactionPages.length + 1; // +1 for the terms page

  return (
    <div className="idfc-stmt-preview">
      {transactionPages.map((pageTxs, pageIdx) => (
        <div key={pageIdx} className="idfc-page">
          {/* Header */}
          <div className="idfc-header">
            <div className="idfc-header-left">
              <h1 className="idfc-title">STATEMENT OF ACCOUNT</h1>
              <div className="idfc-meta-grid">
                <div className="lbl">CUSTOMER ID</div><div className="colon">:</div><div className="val">{account.custId}</div>
                <div className="lbl">ACCOUNT NO</div><div className="colon">:</div><div className="val">{account.accountNo}</div>
                <div className="lbl">STATEMENT PERIOD</div><div className="colon">:</div><div className="val">{metadata.fromDate} TO {metadata.toDate}</div>
              </div>
            </div>
            <div className="idfc-header-right">
              <IdfcLogo />
            </div>
          </div>

          {/* Details (Only on Page 1) */}
          {pageIdx === 0 && (
            <div className="idfc-details-section">
              <div className="idfc-details-cols">
                <div className="idfc-details-left">
                  <div className="idfc-row"><div className="lbl">CUSTOMER NAME</div><div className="colon" style={{ width: '4mm', textAlign: 'center' }}>:</div><div className="val"><strong>{account.custName}</strong></div></div>
                  <div className="idfc-row"><div className="lbl">COMMUNICATION ADDRESS</div><div className="colon" style={{ width: '4mm', textAlign: 'center' }}>:</div><div className="val">
                    {account.addressLines.map((line, i) => <div key={i}>{line}</div>)}
                  </div></div>
                  <div className="idfc-row"><div className="lbl">EMAIL ID</div><div className="colon" style={{ width: '4mm', textAlign: 'center' }}>:</div><div className="val" style={{ color: '#2563eb' }}>{account.email}</div></div>
                  <div className="idfc-row"><div className="lbl">PHONE NO</div><div className="colon" style={{ width: '4mm', textAlign: 'center' }}>:</div><div className="val">{account.phone}</div></div>
                  <div className="idfc-row"><div className="lbl">CKYC ID</div><div className="colon" style={{ width: '4mm', textAlign: 'center' }}>:</div><div className="val">**********6420</div></div>
                  <div className="idfc-row"><div className="lbl">NOMINATION</div><div className="colon" style={{ width: '4mm', textAlign: 'center' }}>:</div><div className="val">{account.nomination}</div></div>
                  <div className="idfc-row"><div className="lbl">NOMINEE NAME</div><div className="colon" style={{ width: '4mm', textAlign: 'center' }}>:</div><div className="val">Janagakumari P</div></div>
                </div>
                <div className="idfc-details-right">
                  <div className="idfc-row"><div className="lbl">ACCOUNT BRANCH</div><div className="colon" style={{ width: '4mm', textAlign: 'center' }}>:</div><div className="val">{account.branchName}</div></div>
                  <div className="idfc-row"><div className="lbl">COLONY BRANCH</div></div>
                  <div className="idfc-row"><div className="lbl">BRANCH ADDRESS</div><div className="colon" style={{ width: '4mm', textAlign: 'center' }}>:</div><div className="val">
                    {account.branchAddress.map((line, i) => <div key={i}>{line}</div>)}
                    <div>{account.branchCity}</div>
                  </div></div>
                  <div className="idfc-row"><div className="lbl">IFSC</div><div className="colon" style={{ width: '4mm', textAlign: 'center' }}>:</div><div className="val">{account.ifsc}</div></div>
                  <div className="idfc-row"><div className="lbl">MICR</div><div className="colon" style={{ width: '4mm', textAlign: 'center' }}>:</div><div className="val">{account.micr}</div></div>
                  <div className="idfc-row"><div className="lbl">ACCOUNT OPENING DATE</div><div className="colon" style={{ width: '4mm', textAlign: 'center' }}>:</div><div className="val">{account.openDate}</div></div>
                  <div className="idfc-row"><div className="lbl">ACCOUNT STATUS</div><div className="colon" style={{ width: '4mm', textAlign: 'center' }}>:</div><div className="val">{account.accountStatus}</div></div>
                  <div className="idfc-row"><div className="lbl">ACCOUNT TYPE</div><div className="colon" style={{ width: '4mm', textAlign: 'center' }}>:</div><div className="val">{account.accountType}</div></div>
                  <div className="idfc-row"><div className="lbl">CURRENCY</div><div className="colon" style={{ width: '4mm', textAlign: 'center' }}>:</div><div className="val">{account.currency}</div></div>
                </div>
              </div>
            </div>
          )}

          {/* Summary Table (On Every Page) */}
          <table className="idfc-summary-table">
            <thead>
              <tr>
                <th>Opening Balance</th>
                <th>Total Debit</th>
                <th>Total Credit</th>
                <th>Closing Balance</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>{formatCurrency(metadata.openingBalance)}</td>
                <td>{formatCurrency(totalDebit)}</td>
                <td>{formatCurrency(totalCredit)}</td>
                <td>{formatCurrency(closingBalance)}</td>
              </tr>
            </tbody>
          </table>

          {/* Transactions Table */}
          <table className="idfc-tx-table">
            <thead>
              <tr>
                <th style={{ width: '12%' }}>Transaction Date</th>
                <th style={{ width: '12%' }}>Value Date</th>
                <th style={{ width: '40%' }}>Particulars</th>
                <th style={{ width: '8%' }}>Cheque No</th>
                <th style={{ width: '9%' }}>Debit</th>
                <th style={{ width: '9%' }}>Credit</th>
                <th style={{ width: '10%' }}>Balance</th>
              </tr>
            </thead>
            <tbody>
              {pageIdx === 0 && (
                <tr className="idfc-opening-row">
                  <td colSpan={6} style={{ textAlign: 'center', fontWeight: 'bold' }}>Opening Balance</td>
                  <td style={{ textAlign: 'right', fontWeight: 'bold' }}>{formatCurrency(metadata.openingBalance)}</td>
                </tr>
              )}
              {pageTxs.map((tx, i) => (
                <tr key={tx.id || i}>
                  <td>{tx.date}</td>
                  <td>{tx.valueDate}</td>
                  <td className="idfc-tx-narr">{tx.narration}</td>
                  <td style={{ textAlign: 'center' }}>{tx.refNo}</td>
                  <td style={{ textAlign: 'right' }}>{tx.type === 'withdrawal' ? formatCurrency(tx.amount) : ''}</td>
                  <td style={{ textAlign: 'right' }}>{tx.type === 'deposit' ? formatCurrency(tx.amount) : ''}</td>
                  <td style={{ textAlign: 'right' }}>{formatCurrency(tx.balance || 0)}</td>
                </tr>
              ))}
              {/* End of statement marker on the very last transaction page */}
              {pageIdx === transactionPages.length - 1 && (
                <tr>
                  <td colSpan={7} style={{ textAlign: 'center', padding: '10px 0', border: 'none', fontWeight: 'bold' }}>
                    ------- End of the statement -------
                  </td>
                </tr>
              )}
            </tbody>
          </table>

          {/* Footer */}
          <div className="idfc-footer">
            <div className="idfc-footer-office">
              REGISTERED OFFICE: IDFC FIRST BANK LIMITED, KRM Tower, 7th Floor, No. 1, Harrington Road, Chetpet, Chennai-600031, Tamilnadu, INDIA.
            </div>
            <div className="idfc-footer-page">
              Page {pageIdx + 1} of {totalPages}
            </div>
          </div>
        </div>
      ))}

      {/* Terms & Abbreviations Page */}
      <div className="idfc-page idfc-terms-page">
        <div className="idfc-terms-section">
          <h3>IMPORTANT MESSAGE</h3>
          <ul>
            <li>Unless the constituent notifies the bank immediately of any discrepancy found by him in this statement, it will be taken that he has found the account correct.</li>
            <li>The closing balance as shown/displayed includes not only the credit balance and / or overdraft limit, but also funds which are under clearing. It excludes the amount marked as lien, if any. Hence the closing balance displayed may not be effective available balance. For any further clarifications, please contact the Branch.</li>
            <li>'Value date' is the effective date of Credit/Debit in the account.</li>
            <li>Bank does not send requests for Internet Banking Login ID, Password, Credit/Debit card numbers, Bank account numbers, or other sensitive financial information by e-mail. If you do receive a message of this type that appears to be from Bank or related to Bank product or Service, please do not respond. Send a copy of the message and any related details to <span style={{ color: '#2563eb' }}>banker@idfcfirstbank.com</span></li>
            <li>This is a system generated output and requires no signature</li>
            <li>Your Deposit accounts are covered under deposit insurance scheme of DICGC, upto Rs. Five lakh. Refer <span style={{ color: '#2563eb' }}>www.dicgc.org.in</span> for details.</li>
            <li>Your debit card offers free Personal accident, Air accident, Lost card and purchase protection cover by meeting certain eligibility criteria. We request you to refer the welcome letter / emallier received at the time of account opening or visit <span style={{ color: '#2563eb' }}>https://www.idfcfirstbank.com/personal-banking/payments/cards/debit-card</span> or call us at 1800 10 888 to know more.</li>
          </ul>

          <h3>IMPORTANT SAFETY TIPS</h3>
          <ul>
            <li>Do not transact at ATM, if you find any suspicious device attached to the ATM machine.</li>
            <li>Never sign blank cheques. Sign cheques only after filling up all details completely.</li>
            <li>Never share your card number, PIN, CVV, OTP, Internet banking User ID, password or URN with anyone on phone, even if the caller claims to be a bank employee. Sharing these details can lead fraud in your account.</li>
          </ul>

          <div className="idfc-contact-info">
            <p><strong>CONTACT US :</strong></p>
            <p>Reach our Bank on Call at 1800 10 888 or <span style={{ color: '#2563eb' }}>banker@idfcfirstbank.com</span></p>
          </div>

          <div className="idfc-grievance">
            <p><strong>GRIEVANCE REDRESSAL :</strong></p>
            <p>If you are not satisfied with the response received from access channels, you can escalate your concern by contacting the Nodal Officer via email - <span style={{ color: '#2563eb' }}>nodalofficer@idfcfirstbank.com</span> or call 022-41652700 between 9:30 am to 6:00 pm (Monday to Saturday, excluding 2nd and 4th Saturdays and bank holidays). For any further escalation, write in to</p>
            <p style={{ marginTop: '4px' }}>Mr. Vipul Raj, PNO, IDFC FIRST Bank Ltd. Building no. 09, 17th floor, Gigaplex Raheja Mindspace IT-5, Airoli, Navi Mumbai – 400708, Maharashtra, India Landmark: Near Capgemini, India. Email - <span style={{ color: '#2563eb' }}>pno@idfcfirstbank.com</span> or call 1800 209 9771 (24x7) .</p>
          </div>

          <div className="idfc-abbreviations">
            <h3>COMMONLY USED ABBREVIATIONS</h3>
            <table className="idfc-abbr-table">
              <tbody>
                <tr><td>A2A</td><td>Account to Account</td></tr>
                <tr><td>ATM</td><td>Automated Teller Machine</td></tr>
                <tr><td>CR</td><td>Credit</td></tr>
                <tr><td>CVV</td><td>Card Verification Value</td></tr>
                <tr><td>DR</td><td>Debit</td></tr>
                <tr><td>FD</td><td>Fixed Deposit</td></tr>
                <tr><td>FT</td><td>Fund Transfer</td></tr>
                <tr><td>FT-REV</td><td>Fund Transfer Reversal</td></tr>
                <tr><td>Fund Trf</td><td>Fund Transfer</td></tr>
                <tr><td>IDFC</td><td>Infrastructure Development Finance Company</td></tr>
                <tr><td>IFSC</td><td>Indian Financial System Code</td></tr>
                <tr><td>IFT</td><td>Internet Fund Transfer</td></tr>
                <tr><td>IMPS</td><td>Immediate Payment Service</td></tr>
                <tr><td>IMPS-CIB</td><td>IMPS Corporate Indian Banking</td></tr>
                <tr><td>IMPS-INET</td><td>Immediate Payment Service Internet Banking</td></tr>
                <tr><td>IMPS-RIB</td><td>Immediate Payment Service Retail Internet Banking</td></tr>
                <tr><td>MICR</td><td>Magnetic Ink Character Recognition</td></tr>
                <tr><td>NEFT</td><td>National Electronic Funds Transfer</td></tr>
                <tr><td>OTP</td><td>One Time Password</td></tr>
                <tr><td>PIN</td><td>Personal Identification Number</td></tr>
                <tr><td>POS</td><td>Point Of Sale</td></tr>
                <tr><td>RD</td><td>Recurring Deposit</td></tr>
                <tr><td>RTGS</td><td>Real Time Gross Settlement Systems</td></tr>
                <tr><td>SI</td><td>Standing Instruction</td></tr>
                <tr><td>TPT</td><td>Third Party Transfer</td></tr>
                <tr><td>TRF</td><td>Transfer</td></tr>
                <tr><td>TXN</td><td>Transaction</td></tr>
                <tr><td>UPI</td><td>Unified Payment Interface</td></tr>
                <tr><td>URN</td><td>Unique Reference Number</td></tr>
              </tbody>
            </table>
          </div>
          
          {/* Footer */}
          <div className="idfc-footer" style={{ border: 'none' }}>
            <div style={{ textAlign: 'center', fontSize: '8pt', fontWeight: 'bold', marginBottom: '2mm' }}>------- End of the statement -------</div>
            <div className="idfc-footer-office">
              REGISTERED OFFICE: IDFC FIRST BANK LIMITED, KRM Tower, 7th Floor, No. 1, Harrington Road, Chetpet, Chennai-600031, Tamilnadu, INDIA.
            </div>
            <div className="idfc-footer-page">
              Page {totalPages} of {totalPages}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
