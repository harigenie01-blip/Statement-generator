import React from 'react';
import { AccountInfo, StatementMetadata, Transaction } from '../types';
import { HdfcLogo } from './HdfcLogo';

interface Props {
  account: AccountInfo;
  metadata: StatementMetadata;
  transactions: Transaction[];
}

// Column widths proportionally matched to original HDFC PDF
// Date 13 + Narr 59 + Ref 32 + ValDt 13 + WD 25 + Dep 25 + Bal 23 = 190mm
const ROWS_PER_PAGE = 45; // Compact rows like original HDFC statement

export const StatementPreview: React.FC<Props> = ({ account, metadata, transactions }) => {
  // Pagination
  const pages: Transaction[][] = [];
  let batch: Transaction[] = [];
  let lines = 0;
  transactions.forEach(t => {
    let h = 0;
    const narrLines = (t.narration || '').replace(/\\n/g, '\n').split('\n');
    narrLines.forEach(l => {
      // Safely estimate wrapped lines for long narrations
      h += Math.max(1, Math.ceil(l.length / 26));
    });

    if (lines + h > ROWS_PER_PAGE && batch.length > 0) {
      pages.push(batch); batch = [t]; lines = h;
    } else { batch.push(t); lines += h; }
  });
  if (batch.length > 0) pages.push(batch);
  if (pages.length === 0) pages.push([]);

  const drAmt = transactions.filter(t => t.type === 'withdrawal').reduce((a, b) => a + b.amount, 0);
  const crAmt = transactions.filter(t => t.type === 'deposit').reduce((a, b) => a + b.amount, 0);
  const drCt = transactions.filter(t => t.type === 'withdrawal').length;
  const crCt = transactions.filter(t => t.type === 'deposit').length;
  const closingBal = transactions.length > 0 ? (transactions[transactions.length - 1].balance ?? metadata.openingBalance) : metadata.openingBalance;

  return (
    <div className="hdfc-stmt-container">
      {pages.map((pg, pi) => (
        <div key={pi} className="hdfc-page">

          {/* Page Number */}
          <div className="hp-pagenum">Page No .: {pi + 1}</div>

          {/* ===== TOP SECTION: Logo + Address (Left) | Account Info (Right) ===== */}
          <div className="hp-top-layout">
            <div className="hp-left-part">
              <div className="hp-logo-block">
                <HdfcLogo style={{ width: '170px' }} />
              </div>

              <div className="hp-cust-box">
                <div className="hp-cust-name">{account.custName}</div>
                {account.addressLines.map((l, i) => l ? <div key={i}>{l}</div> : null)}
                <div style={{ marginTop: '4mm', fontWeight: 'bold' }}>JOINT HOLDERS :&nbsp;{account.jointHolders}</div>
              </div>

              <div className="hp-nomination">Nomination : {account.nomination}</div>
            </div>

            <div className="hp-right-part">
              <div className="hp-acct-info">
                <table>
                  <tbody>
                    <TR l="Account Branch" v={account.branchName} />
                    <TR l="Address" v={account.branchAddress.map((line, i) => <div key={i}>{line}</div>)} />
                    <TR l="City" v={account.branchCity} />
                    <TR l="State" v={account.branchState} />
                    <TR l="Phone no." v={account.phone} />
                    <TR l="OD Limit" v={account.odLimit} />
                    <TR l="Currency" v={account.currency} />
                    <TR l="Email" v={account.email} />
                    <TR l="Cust ID" v={account.custId} />
                    <TR l="Account No" v={<>{account.accountNo}&nbsp;&nbsp;{account.accountLabel}</>} />
                    <TR l="A/C Open Date" v={account.openDate} />
                    <TR l="Account Status" v={account.accountStatus} />
                    <TR l="RTGS/NEFT IFSC" v={<>{account.ifsc}&nbsp;&nbsp;&nbsp;&nbsp;MICR : {account.micr}</>} />
                    <TR l="Branch Code" v={account.branchCode} />
                    <TR l="Account Type" v={account.accountType} />
                  </tbody>
                </table>
              </div>
            </div>
          </div>

          {/* Period + Heading */}
          <div className="hp-heading-row">
            <div className="hp-dates">
              From :&nbsp;&nbsp;{metadata.fromDate}
              &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;
              To :&nbsp;&nbsp;{metadata.toDate}
            </div>
            <div className="hp-stmt-heading">Statement of account</div>
          </div>

          {/* Transaction Table */}
          <div className="hp-txn-table-wrap">
            <table className="hp-txn-table">
              <thead>
                <tr>
                  <th className="td-date">Date</th>
                  <th className="td-narr">Narration</th>
                  <th className="td-ref">Chq./Ref.No.</th>
                  <th className="td-valdt">Value Dt</th>
                  <th className="td-wd">Withdrawal Amt.</th>
                  <th className="td-dep">Deposit Amt.</th>
                  <th className="td-bal">Closing Balance</th>
                </tr>
              </thead>
              <tbody>
                {pg.map((t, idx) => {
                  const lineArr = (t.narration || '').replace(/\\n/g, '\n').split('\n');
                  return (
                    <React.Fragment key={t.id || idx}>
                      <tr>
                        <td className="td-date">{t.date}</td>
                        <td className="td-narr">{lineArr[0]}</td>
                        <td className="td-ref">{t.refNo}</td>
                        <td className="td-valdt">{t.valueDate || t.date}</td>
                        <td className="td-wd">{t.type === 'withdrawal' ? fmt(t.amount) : ''}</td>
                        <td className="td-dep">{t.type === 'deposit' ? fmt(t.amount) : ''}</td>
                        <td className="td-bal">{fmt(t.balance ?? 0)}</td>
                      </tr>
                      {lineArr.slice(1).map((ln, li) => (
                        <tr key={li}>
                          <td className="td-date" />
                          <td className="td-narr" style={{ paddingTop: 0, lineHeight: 1.1 }}>{ln}</td>
                          <td /><td /><td /><td /><td />
                        </tr>
                      ))}
                    </React.Fragment>
                  );
                })}
              </tbody>
            </table>
          </div>

          {/* LAST PAGE: Summary + Generated Info + Disclaimer */}
          {pi === pages.length - 1 && (
            <div className="hp-footer-box">
              <div className="hp-summary">
                <div className="hp-summary-title">STATEMENT SUMMARY :-</div>
                <table className="hp-summary-table">
                  <thead>
                    <tr>
                      <th>Opening Balance</th><th>Dr Count</th><th>Cr Count</th>
                      <th>Debits</th><th>Credits</th><th>Closing Bal</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>{fmt(metadata.openingBalance)}</td>
                      <td>{drCt}</td><td>{crCt}</td>
                      <td>{fmt(drAmt)}</td><td>{fmt(crAmt)}</td>
                      <td>{fmt(closingBal)}</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <div className="hp-gen-details">
                <span>Generated On: {metadata.generatedOn} {metadata.generatedAt}</span>
                <span>Generated By: {metadata.generatedBy}</span>
                <span>Requesting Branch Code: {metadata.reqBranchCode}</span>
              </div>

              <div className="hp-comp-box-wrap">
                <div className="hp-comp-msg-box">
                  This is a computer generated statement and does<br />not require signature.
                </div>
              </div>
            </div>
          )}

          {/* Footer — every page */}
          <div className="hp-footer">
            <div className="hp-footer-top">
              <div className="hp-footer-bank">HDFC BANK LIMITED</div>
              <div className="hp-footer-note">*Closing balance includes funds earmarked for hold and uncleared funds</div>
            </div>
            <div className="hp-footer-legal">
              Contents of this statement will be considered correct if no error is reported within 30 days of receipt of statement. The address on this statement is that on record with the Bank as at the day of requesting<br />
              this statement.<br />
              <strong>State account branch GSTN:{account.branchGstn}</strong><br />
              HDFC Bank GSTIN number details are available at https://www.hdfcbank.com/personal/making-payments/online-tax-payment/goods-and-service-tax.<br />
              Registered Office Address: HDFC Bank House,Senapati Bapat Marg,Lower Parel,Mumbai 400013
            </div>
          </div>

        </div>
      ))}
    </div>
  );
};

// Tiny helper for account info rows
const TR = ({ l, v }: { l: React.ReactNode; v: React.ReactNode }) => (
  <tr>
    <td className="lbl" style={{ color: '#000' }}>{l}</td>
    <td className="colon" style={{ color: '#000' }}>:</td>
    <td className="val" style={{ color: '#000' }}>{v}</td>
  </tr>
);

const fmt = (n: number) => n.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
