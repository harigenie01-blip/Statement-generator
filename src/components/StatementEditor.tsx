import React from 'react';
import { AccountInfo, StatementMetadata, Transaction } from '../types';
import { generateRandomTransactions } from '../data/sampleData';

interface Props {
  account: AccountInfo;
  setAccount: React.Dispatch<React.SetStateAction<AccountInfo>>;
  metadata: StatementMetadata;
  setMetadata: React.Dispatch<React.SetStateAction<StatementMetadata>>;
  transactions: Transaction[];
  setTransactions: React.Dispatch<React.SetStateAction<Transaction[]>>;
  recalc: (txs: Transaction[], op: number) => Transaction[];
  handleLoadSample: () => void;
}

export const StatementEditor: React.FC<Props> = ({ account, setAccount, metadata, setMetadata, transactions, setTransactions, recalc, handleLoadSample }) => {
  const updateAcc = (k: keyof AccountInfo, v: string) => {
    setAccount(p => ({ ...p, [k]: v }));
    if (k === 'custId') {
      setMetadata(p => ({ ...p, generatedBy: v }));
    }
  };
  const updateAddr = (i: number, v: string) => {
    const next = [...account.addressLines]; next[i] = v; setAccount(p => ({ ...p, addressLines: next }));
  };
  const updateBrAddr = (i: number, v: string) => {
    const next = [...account.branchAddress]; next[i] = v; setAccount(p => ({ ...p, branchAddress: next }));
  };
  const updateMeta = (k: keyof StatementMetadata, v: string | number) => setMetadata(p => ({ ...p, [k]: v }));

  const addRow = () => {
    setTransactions(p => [...p, { id: Math.random().toString(), date: '', narration: '', refNo: '', valueDate: '', type: 'withdrawal', amount: 0 }]);
  };

  const updateTxs = (idx: number, k: keyof Transaction, v: string | number) => {
    const next = [...transactions];
    (next[idx] as any)[k] = v;
    setTransactions(recalc(next, metadata.openingBalance));
  };

  const handleCsvUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (evt) => {
      const text = evt.target?.result as string;
      if (!text) return;

      const lines = text.split(/\r?\n/);
      const newTxns: Transaction[] = [];

      const parseCsvLine = (str: string) => {
        const ret = [];
        let val = "", inQuotes = false;
        for (let i = 0; i < str.length; i++) {
          let ch = str[i];
          if (inQuotes) {
            if (ch === '"') {
              if (i < str.length - 1 && str[i + 1] === '"') { val += '"'; i++; }
              else inQuotes = false;
            } else val += ch;
          } else {
            if (ch === '"') inQuotes = true;
            else if (ch === ',') { ret.push(val.trim()); val = ""; }
            else val += ch;
          }
        }
        ret.push(val.trim());
        return ret;
      };

      // Try to detect if the first line is header
      let startIdx = 0;
      if (lines[0] && lines[0].toLowerCase().includes('date')) startIdx = 1;

      for (let i = startIdx; i < lines.length; i++) {
        const line = lines[i].trim();
        if (!line) continue;
        const cols = parseCsvLine(line);
        if (cols.length < 5) continue; // Minimum columns needed

        // Assuming standard HDFC format: Date, Narration, RefNo, ValueDt, Withdrawal, Deposit
        const date = cols[0] || '';
        const narration = cols[1] || '';
        const refNo = cols[2] || '';
        const valueDate = cols[3] || date;
        const wdStr = cols[4] ? cols[4].replace(/,/g, '') : '0';
        const depStr = cols[5] ? cols[5].replace(/,/g, '') : '0';
        
        const wd = parseFloat(wdStr) || 0;
        const dep = parseFloat(depStr) || 0;

        if (!date.match(/^\d{2}\/\d{2}\/\d{2,4}$/)) continue; // basic date validation

        newTxns.push({
          id: `csv_${Date.now()}_${i}`,
          date,
          narration: narration.replace(/\\n/g, '\n'),
          refNo,
          valueDate,
          type: wd > 0 ? 'withdrawal' : 'deposit',
          amount: wd > 0 ? wd : dep,
          balance: 0
        });
      }

      if (newTxns.length > 0) {
        if (window.confirm(`Successfully parsed ${newTxns.length} transactions. Do you want to REPLACE existing transactions (OK) or APPEND to them (Cancel)?`)) {
          setTransactions(recalc(newTxns, metadata.openingBalance));
        } else {
          setTransactions(prev => recalc([...prev, ...newTxns], metadata.openingBalance));
        }
      } else {
        alert('Could not find any valid transactions in the CSV. Please ensure columns match HDFC format (Date, Narration, RefNo, Value Date, Withdrawal, Deposit).');
      }
    };
    reader.readAsText(file);
    e.target.value = ''; // Reset input
  };

  const delRow = (idx: number) => {
    setTransactions(recalc(transactions.filter((_, i) => i !== idx), metadata.openingBalance));
  };

  /* ---- Salary auto-fill state ---- */
  const [salaryEnabled, setSalaryEnabled] = React.useState(false);
  const [salaryAmount, setSalaryAmount] = React.useState('');
  const [salaryFrom, setSalaryFrom] = React.useState('');
  const [salaryTo, setSalaryTo] = React.useState('');
  const [addRandom, setAddRandom] = React.useState(true);
  const [salaryNarration, setSalaryNarration] = React.useState('NEFT CR-YESB00012401-KGISL EDUCATIONAL INS\nTITUTIONS-NETPAY-N');

  const generateSalaryEntries = () => {
    const amt = parseFloat(salaryAmount);
    if (!amt || !salaryFrom || !salaryTo) {
      alert('Please fill Salary Amount, From Month (MM/YYYY) and To Month (MM/YYYY).');
      return;
    }
    const [fM, fY] = salaryFrom.split('/').map(Number);
    const [tM, tY] = salaryTo.split('/').map(Number);
    if (!fM || !fY || !tM || !tY) {
      alert('Use MM/YYYY format for salary months (e.g., 03/2026)');
      return;
    }

    const newTxns: Transaction[] = [];
    let m = fM, y = fY;
    const now = new Date();

    while (y < tY || (y === tY && m <= tM)) {
      // Prevent generation for completely future months
      if (y > now.getFullYear() || (y === now.getFullYear() && m > now.getMonth() + 1)) {
        break;
      }

      // Add random transactions for this month (before salary)
      if (addRandom) {
        // Auto-vary transactions between 12-18 per month for realism
        const cnt = Math.floor(Math.random() * 7) + 12; // Random between 12-18
        const rndTxns = generateRandomTransactions(m, y, cnt);
        newTxns.push(...rndTxns.map(t => ({ ...t, balance: 0 })));
      }

      // Last working day of month
      let d = new Date(y, m, 0);
      while (d.getDay() === 0 || d.getDay() === 6) {
        d = new Date(d.getTime() - 86400000);
      }
      
      // Only inject the salary if that date has actually occurred
      if (d <= now) {
        const dd = String(d.getDate()).padStart(2, '0');
        const mm = String(d.getMonth() + 1).padStart(2, '0');
        const yy = String(d.getFullYear()).slice(-2);
        const dateStr = `${dd}/${mm}/${yy}`;
        const refNum = String(Math.floor(Math.random() * 900000 + 100000));

        newTxns.push({
          id: `sal_${m}_${y}`,
          date: dateStr,
          narration: salaryNarration,
          refNo: `N${refNum}`,
          valueDate: dateStr,
          type: 'deposit',
          amount: amt,
          balance: 0,
        });
      }

      m++;
      if (m > 12) { m = 1; y++; }
    }

    if (newTxns.length === 0) {
      alert('No auto-entries were spawned (check if dates are in the future).');
      return;
    }

    // Flush old auto-generated transactions so they don't append infinitely, and purge rogue future-dated entries
    const existing = transactions.filter(t => {
      if (!t.date || t.date.trim() === '') return false;
      if (t.id.startsWith('sal_') || /^r\d+/.test(t.id)) return false; // remove old generations
      
      // Strict purge of any leftover future manual dates to guarantee correctness
      const parse = (s: string) => {
        const [d2, m2, y2] = s.split('/').map(Number);
        return new Date(2000 + (y2||0), (m2||1)-1, d2||1);
      };
      if (parse(t.date) > now) return false;
      
      return true;
    });

    const merged = [...existing, ...newTxns];

    // Sort to perform chronological simulation for balance capping
    merged.sort((a, b) => {
      if (!a.date) return 1;
      if (!b.date) return -1;
      const parse = (s: string) => {
        const [d, m, y] = s.split('/').map(Number);
        return (2000 + (y || 0)) * 10000 + (m || 0) * 100 + (d || 0);
      };
      return parse(a.date) - parse(b.date);
    });

    let runningBal = metadata.openingBalance;
    const clamped = merged.map(t => {
      const isAuto = t.id.startsWith('sal_') || /^r\d+/.test(t.id);
      
      if (t.type === 'withdrawal') {
         if (runningBal - t.amount < 50 && isAuto) {
           if (runningBal < 200) {
              // Critical low balance: organically flip to a deposit to replenish account!
              t.type = 'deposit';
              t.amount = Math.floor(Math.random() * 5000) + 1000;
              runningBal += t.amount;
           } else {
              // Just safely trim the withdrawal to 60% of the remaining balance
              t.amount = Math.floor(runningBal * 0.6);
              runningBal -= t.amount;
           }
         } else {
           runningBal -= t.amount;
         }
      } else {
         runningBal += t.amount;
      }
      return t;
    });

    // The recalc() will now recalculate on safely clamped amounts without falling below zero
    setTransactions(recalc(clamped, metadata.openingBalance));

    // Auto-sync PDF header dates based on generator bounds
    const currM = now.getMonth() + 1;
    const currY = now.getFullYear();

    const startDD = '01';
    const startMM = String(fM).padStart(2, '0');
    const startYY = fY;

    let endDD = '', endMM = '', endYY = 0;
    if (tY === currY && tM === currM) {
      endDD = String(now.getDate()).padStart(2, '0');
      endMM = String(currM).padStart(2, '0');
      endYY = currY;
    } else if (tY < currY || (tY === currY && tM < currM)) {
      endDD = String(new Date(tY, tM, 0).getDate()).padStart(2, '0');
      endMM = String(tM).padStart(2, '0');
      endYY = tY;
    }

    if (endDD && endMM && endYY) {
      setMetadata(p => ({
        ...p, 
        fromDate: `${startDD}/${startMM}/${startYY}`,
        toDate: `${endDD}/${endMM}/${endYY}`
      }));
    }

    alert(`✅ Added ${newTxns.length} entries successfully (including ${newTxns.filter(t => t.id.startsWith('sal_')).length} salary credits)!`);
  };



  return (
    <div className="form-wrap">
      {/* ---- Column 1: Customer Details ---- */}
      <section className="form-card">
        <h3><span className="icon">👤</span> Customer Details</h3>
        <div className="fg"><label>Full Name (As Shown)</label><input value={account.custName} onChange={e => updateAcc('custName', e.target.value)} /></div>
        <div className="fg"><label>Address Line 1</label><input value={account.addressLines[0]} onChange={e => updateAddr(0, e.target.value)} /></div>
        <div className="fg"><label>Address Line 2</label><input value={account.addressLines[1]} onChange={e => updateAddr(1, e.target.value)} /></div>
        <div className="fg"><label>Address Line 3</label><input value={account.addressLines[2]} onChange={e => updateAddr(2, e.target.value)} /></div>
        <div className="fg"><label>City & Pincode</label><input value={account.addressLines[3]} onChange={e => updateAddr(3, e.target.value)} /></div>
        <div className="fg"><label>State & Country</label><input value={account.addressLines[4]} onChange={e => updateAddr(4, e.target.value)} /></div>
        <div className="fg"><label>Joint Holders</label><input value={account.jointHolders} placeholder="Leave blank if none" onChange={e => updateAcc('jointHolders', e.target.value)} /></div>
        <div className="fg"><label>Nomination</label><input value={account.nomination} onChange={e => updateAcc('nomination', e.target.value)} /></div>
      </section>

      {/* ---- Column 2: Account Details ---- */}
      <section className="form-card">
        <h3><span className="icon">🏦</span> Account Details</h3>
        <div className="fg"><label>Account Branch</label><input value={account.branchName} onChange={e => updateAcc('branchName', e.target.value)} /></div>
        <div className="fg"><label>Branch Address (Line 1)</label><input value={account.branchAddress[0]} onChange={e => updateBrAddr(0, e.target.value)} /></div>
        <div className="fg"><label>Branch Address (Line 2)</label><input value={account.branchAddress[1]} onChange={e => updateBrAddr(1, e.target.value)} /></div>
        <div className="fg"><label>Branch Address (Line 3)</label><input value={account.branchAddress[2]} onChange={e => updateBrAddr(2, e.target.value)} /></div>
        <div className="grid2">
          <div className="fg"><label>City</label><input value={account.branchCity} onChange={e => updateAcc('branchCity', e.target.value)} /></div>
          <div className="fg"><label>State</label><input value={account.branchState} onChange={e => updateAcc('branchState', e.target.value)} /></div>
        </div>
        <div className="fg"><label>Phone No.</label><input value={account.phone} onChange={e => updateAcc('phone', e.target.value)} /></div>
        <div className="grid2">
          <div className="fg"><label>OD Limit</label><input value={account.odLimit} onChange={e => updateAcc('odLimit', e.target.value)} /></div>
          <div className="fg"><label>Currency</label><input value={account.currency} onChange={e => updateAcc('currency', e.target.value)} /></div>
        </div>
        <div className="fg"><label>Email</label><input value={account.email} onChange={e => updateAcc('email', e.target.value)} /></div>
        <div className="grid2">
          <div className="fg"><label>Customer ID</label><input value={account.custId} onChange={e => updateAcc('custId', e.target.value)} /></div>
          <div className="fg"><label>Account Status</label><input value={account.accountStatus} onChange={e => updateAcc('accountStatus', e.target.value)} /></div>
        </div>
        <div className="fg"><label>Account No</label><input value={account.accountNo} onChange={e => updateAcc('accountNo', e.target.value)} /></div>
        <div className="fg"><label>Account Label (Prime Potential etc.)</label><input value={account.accountLabel} onChange={e => updateAcc('accountLabel', e.target.value)} /></div>
        <div className="grid2">
          <div className="fg"><label>A/C Open Date</label><input value={account.openDate} onChange={e => updateAcc('openDate', e.target.value)} /></div>
          <div className="fg"><label>Branch Code</label><input value={account.branchCode} onChange={e => updateAcc('branchCode', e.target.value)} /></div>
        </div>
        <div className="grid2">
          <div className="fg"><label>RTGS/NEFT IFSC</label><input value={account.ifsc} onChange={e => updateAcc('ifsc', e.target.value)} /></div>
          <div className="fg"><label>MICR</label><input value={account.micr} onChange={e => updateAcc('micr', e.target.value)} /></div>
        </div>
        <div className="fg"><label>Account Type</label><input value={account.accountType} onChange={e => updateAcc('accountType', e.target.value)} /></div>
        <div className="fg"><label>State GSTN (Branch)</label><input value={account.branchGstn} onChange={e => updateAcc('branchGstn', e.target.value)} /></div>
      </section>

      {/* ---- Column 3: Period & Salary ---- */}
      <section className="form-card">
        <h3><span className="icon">📅</span> Statement Period & Balance</h3>
        <div className="grid2">
          <div className="fg"><label>From Date (DD/MM/YYYY)</label><input value={metadata.fromDate} onChange={e => updateMeta('fromDate', e.target.value)} /></div>
          <div className="fg"><label>To Date (DD/MM/YYYY)</label><input value={metadata.toDate} onChange={e => updateMeta('toDate', e.target.value)} /></div>
        </div>
        <div className="fg"><label>Opening Balance (₹)</label><input type="number" value={metadata.openingBalance} onChange={e => updateMeta('openingBalance', parseFloat(e.target.value) || 0)} /></div>
        <div className="grid2">
          <div className="fg"><label>Generated On</label><input value={metadata.generatedOn} onChange={e => updateMeta('generatedOn', e.target.value)} /></div>
          <div className="fg"><label>Generated By (Cust ID)</label><input value={metadata.generatedBy} onChange={e => updateMeta('generatedBy', e.target.value)} /></div>
        </div>
        <div className="grid2">
          <div className="fg"><label>Generated At (HH:MM)</label><input value={metadata.generatedAt} onChange={e => updateMeta('generatedAt', e.target.value)} /></div>
          <div className="fg"><label>Requesting Branch Code</label><input value={metadata.reqBranchCode} onChange={e => updateMeta('reqBranchCode', e.target.value)} /></div>
        </div>

        {/* ---- Salary Auto-Fill Section ---- */}
        <div className="salary-section">
          <label className="salary-toggle-label">
            <input type="checkbox" checked={salaryEnabled} onChange={e => setSalaryEnabled(e.target.checked)} />
            <span>Auto-add Salary Credit (last working day of each month)</span>
          </label>

          {salaryEnabled && (
            <div className="salary-fields">
              <div className="fg">
                <label>Salary Amount (₹)</label>
                <input type="number" value={salaryAmount} placeholder="e.g. 45000" onChange={e => setSalaryAmount(e.target.value)} />
              </div>
              <div className="grid2">
                <div className="fg">
                  <label>From Month (MM/YYYY)</label>
                  <input value={salaryFrom} placeholder="12/2025" onChange={e => setSalaryFrom(e.target.value)} />
                </div>
                <div className="fg">
                  <label>To Month (MM/YYYY)</label>
                  <input value={salaryTo} placeholder="04/2026" onChange={e => setSalaryTo(e.target.value)} />
                </div>
              </div>
              <div className="fg">
                <label>Salary Credit Narration</label>
                <textarea className="salary-narr-input" value={salaryNarration} onChange={e => setSalaryNarration(e.target.value)} />
              </div>
              <div className="salary-random-row">
                <label className="salary-random-label">
                  <input type="checkbox" checked={addRandom} onChange={e => setAddRandom(e.target.checked)} />
                  <span>Add realistic random transactions (~12-18 per month, auto-varied)</span>
                </label>
              </div>
              <button className="salary-generate-btn" onClick={generateSalaryEntries}>⚡ Generate Salary + Transactions</button>
            </div>
          )}
        </div>
      </section>

      {/* ---- Full Width: Transactions ---- */}

      <section className="form-card txn-card">
        <div className="txn-top-bar">
          <h3><span className="icon">💳</span> Transactions</h3>
          <div className="btn-group">
            <label className="csv-upload-btn">
              📁 Upload CSV
              <input type="file" accept=".csv" onChange={handleCsvUpload} style={{ display: 'none' }} />
            </label>
            <button className="add-row-btn" onClick={addRow}>+ Add Row</button>
            <button className="sample-btn" onClick={handleLoadSample}>📥 Load Sample Data</button>
          </div>
        </div>
        <div className="txn-scroll">
          <table className="txn-input-tbl">
            <thead>
              <tr>
                <th style={{width:100}}>Date<br/><span style={{fontSize:9,fontWeight:400,textTransform:'none'}}>(DD/MM/YY)</span></th>
                <th style={{width:340}}>Narration (use ↵ for line 2)</th>
                <th style={{width:170}}>Chq./Ref.No.</th>
                <th style={{width:100}}>Value Dt</th>
                <th style={{width:100}}>Type</th>
                <th style={{width:120}}>Amount (₹)</th>
                <th style={{width:140}}>Closing Balance</th>
                <th style={{width:40}}></th>
              </tr>
            </thead>
            <tbody>
              {transactions.map((t, idx) => (
                <tr key={t.id}>
                  <td><input value={t.date} onChange={e => updateTxs(idx, 'date', e.target.value)} /></td>
                  <td><textarea value={t.narration} onChange={e => updateTxs(idx, 'narration', e.target.value)} /></td>
                  <td><input value={t.refNo} onChange={e => updateTxs(idx, 'refNo', e.target.value)} /></td>
                  <td><input value={t.valueDate} onChange={e => updateTxs(idx, 'valueDate', e.target.value)} /></td>
                  <td>
                    <select value={t.type} onChange={e => updateTxs(idx, 'type', e.target.value)}>
                      <option value="withdrawal">Withdrawal</option>
                      <option value="deposit">Deposit</option>
                    </select>
                  </td>
                  <td><input type="number" value={t.amount} onChange={e => updateTxs(idx, 'amount', parseFloat(e.target.value) || 0)} /></td>
                  <td><div className="balance-cell">{t.balance?.toLocaleString('en-US', {minimumFractionDigits:2, maximumFractionDigits:2})}</div></td>
                  <td><button className="del-btn" onClick={() => delRow(idx)}>×</button></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="tip-bar">💡 Tip: Narration supports two lines — press Enter to add second line. Amounts auto-tally closing balance in real-time.</div>
      </section>
    </div>
  );
};
