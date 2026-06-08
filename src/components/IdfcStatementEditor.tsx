import React from 'react';
import { AccountInfo, StatementMetadata, Transaction } from '../types';
import { generateIdfcTransactions } from '../data/sampleData';
import { IDFC_SAMPLE_TRANSACTIONS } from '../data/idfcSampleData';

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

export const IdfcStatementEditor: React.FC<Props> = ({ account, setAccount, metadata, setMetadata, transactions, setTransactions, recalc, handleLoadSample }) => {
  const updateAcc = (k: keyof AccountInfo, v: string) => {
    setAccount(p => ({ ...p, [k]: v }));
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

  const delRow = (idx: number) => {
    setTransactions(recalc(transactions.filter((_, i) => i !== idx), metadata.openingBalance));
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

      let startIdx = 0;
      if (lines[0] && lines[0].toLowerCase().includes('date')) startIdx = 1;

      for (let i = startIdx; i < lines.length; i++) {
        const line = lines[i].trim();
        if (!line) continue;
        const cols = parseCsvLine(line);
        if (cols.length < 5) continue;

        const date = cols[0] || '';
        const narration = cols[1] || '';
        const refNo = cols[2] || '';
        const valueDate = cols[3] || date;
        const wdStr = cols[4] ? cols[4].replace(/,/g, '') : '0';
        const depStr = cols[5] ? cols[5].replace(/,/g, '') : '0';
        
        const wd = parseFloat(wdStr) || 0;
        const dep = parseFloat(depStr) || 0;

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
        alert('Could not find any valid transactions in the CSV.');
      }
    };
    reader.readAsText(file);
    e.target.value = '';
  };

  /* ---- Salary auto-fill state ---- */
  const [salaryEnabled, setSalaryEnabled] = React.useState(false);
  const [salaryAmount, setSalaryAmount] = React.useState('');
  const [salaryFrom, setSalaryFrom] = React.useState('');
  const [salaryTo, setSalaryTo] = React.useState('');
  const [addRandom, setAddRandom] = React.useState(true);
  const [salaryNarration, setSalaryNarration] = React.useState('NACH/SAL-ALLEGIBERINDPVT/SALA RY');

  const generateSalaryEntries = () => {
    const amt = parseFloat(salaryAmount);
    if (!amt || !salaryFrom || !salaryTo) {
      alert('Please fill Salary Amount, From Month (MM/YYYY) and To Month (MM/YYYY).');
      return;
    }
    const [fM, fY] = salaryFrom.split('/').map(Number);
    const [tM, tY] = salaryTo.split('/').map(Number);
    if (!fM || !fY || !tM || !tY) {
      alert('Use MM/YYYY format for salary months (e.g., 03/2024)');
      return;
    }

    const newTxns: Transaction[] = [];
    let m = fM, y = fY;
    const now = new Date();
    const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

    while (y < tY || (y === tY && m <= tM)) {
      if (y > now.getFullYear() || (y === now.getFullYear() && m > now.getMonth() + 1)) break;

      if (addRandom) {
        const cnt = Math.floor(Math.random() * 7) + 12;
        const rndTxns = generateIdfcTransactions(m, y, cnt);
        newTxns.push(...rndTxns.map(t => ({ ...t, balance: 0 })));
      }

      let d = new Date(y, m, 0);
      while (d.getDay() === 0 || d.getDay() === 6) d = new Date(d.getTime() - 86400000);
      
      if (d <= now) {
        const dd = String(d.getDate()).padStart(2, '0');
        const mmName = months[d.getMonth()];
        const yy = d.getFullYear();
        const dateStr = `${dd}-${mmName}-${yy}`;

        newTxns.push({
          id: `sal_${m}_${y}`,
          date: dateStr,
          narration: salaryNarration,
          refNo: '',
          valueDate: dateStr,
          type: 'deposit',
          amount: amt,
          balance: 0,
        });
      }
      m++; if (m > 12) { m = 1; y++; }
    }

    const existing = transactions.filter(t => !t.id.startsWith('sal_') && !t.id.startsWith('idfc_r'));
    const merged = [...existing, ...newTxns];

    merged.sort((a, b) => {
      const parse = (s: string) => {
        const parts = s.split('-');
        if (parts.length < 3) return 0;
        const d = parseInt(parts[0]);
        const m = months.indexOf(parts[1]);
        const y = parseInt(parts[2]);
        return y * 10000 + m * 100 + d;
      };
      return parse(a.date) - parse(b.date);
    });

    let runningBal = metadata.openingBalance;
    const clamped = merged.map(t => {
      const isAuto = t.id.startsWith('sal_') || t.id.startsWith('idfc_r');
      if (t.type === 'withdrawal') {
         if (runningBal - t.amount < 100 && isAuto) {
            t.amount = Math.max(0, Math.floor(runningBal * 0.4));
         }
         runningBal -= t.amount;
      } else {
         runningBal += t.amount;
      }
      return t;
    });

    setTransactions(recalc(clamped, metadata.openingBalance));
    alert(`✅ Added ${newTxns.length} entries successfully!`);
  };

  return (
    <div className="form-wrap">
      {/* ---- Column 1: Customer Details ---- */}
      <section className="form-card">
        <h3><span className="icon">👤</span> Customer Details</h3>
        <div className="fg"><label>Full Name</label><input value={account.custName} onChange={e => updateAcc('custName', e.target.value)} /></div>
        <div className="fg"><label>Address Line 1</label><input value={account.addressLines[0]} onChange={e => updateAddr(0, e.target.value)} /></div>
        <div className="fg"><label>Address Line 2</label><input value={account.addressLines[1]} onChange={e => updateAddr(1, e.target.value)} /></div>
        <div className="fg"><label>Address Line 3</label><input value={account.addressLines[2]} onChange={e => updateAddr(2, e.target.value)} /></div>
        <div className="fg"><label>City & State</label><input value={account.addressLines[3]} onChange={e => updateAddr(3, e.target.value)} /></div>
        <div className="fg"><label>Nomination</label><input value={account.nomination} onChange={e => updateAcc('nomination', e.target.value)} /></div>
      </section>

      {/* ---- Column 2: Account Details ---- */}
      <section className="form-card">
        <h3><span className="icon">🏦</span> Account Details</h3>
        <div className="fg"><label>Account Branch</label><input value={account.branchName} onChange={e => updateAcc('branchName', e.target.value)} /></div>
        <div className="fg"><label>Branch Address (Line 1)</label><input value={account.branchAddress[0]} onChange={e => updateBrAddr(0, e.target.value)} /></div>
        <div className="fg"><label>Branch Address (Line 2)</label><input value={account.branchAddress[1]} onChange={e => updateBrAddr(1, e.target.value)} /></div>
        <div className="grid2">
          <div className="fg"><label>City</label><input value={account.branchCity} onChange={e => updateAcc('branchCity', e.target.value)} /></div>
          <div className="fg"><label>Phone No.</label><input value={account.phone} onChange={e => updateAcc('phone', e.target.value)} /></div>
        </div>
        <div className="grid2">
          <div className="fg"><label>Customer ID</label><input value={account.custId} onChange={e => updateAcc('custId', e.target.value)} /></div>
          <div className="fg"><label>Account No</label><input value={account.accountNo} onChange={e => updateAcc('accountNo', e.target.value)} /></div>
        </div>
        <div className="grid2">
          <div className="fg"><label>IFSC</label><input value={account.ifsc} onChange={e => updateAcc('ifsc', e.target.value)} /></div>
          <div className="fg"><label>MICR</label><input value={account.micr} onChange={e => updateAcc('micr', e.target.value)} /></div>
        </div>
        <div className="fg"><label>Account Opening Date</label><input value={account.openDate} onChange={e => updateAcc('openDate', e.target.value)} /></div>
        <div className="fg"><label>Account Status</label><input value={account.accountStatus} onChange={e => updateAcc('accountStatus', e.target.value)} /></div>
        <div className="fg"><label>Account Type</label><input value={account.accountType} onChange={e => updateAcc('accountType', e.target.value)} /></div>
      </section>

      {/* ---- Column 3: Period & Salary ---- */}
      <section className="form-card">
        <h3><span className="icon">📅</span> Period & Balance</h3>
        <div className="grid2">
          <div className="fg"><label>From Date</label><input value={metadata.fromDate} onChange={e => updateMeta('fromDate', e.target.value)} /></div>
          <div className="fg"><label>To Date</label><input value={metadata.toDate} onChange={e => updateMeta('toDate', e.target.value)} /></div>
        </div>
        <div className="fg"><label>Opening Balance (₹)</label><input type="number" value={metadata.openingBalance} onChange={e => updateMeta('openingBalance', parseFloat(e.target.value) || 0)} /></div>
        
        <div className="salary-section">
          <label className="salary-toggle-label">
            <input type="checkbox" checked={salaryEnabled} onChange={e => setSalaryEnabled(e.target.checked)} />
            <span>Auto-add Salary & Transactions</span>
          </label>

          {salaryEnabled && (
            <div className="salary-fields">
              <div className="fg">
                <label>Salary Amount (₹)</label>
                <input type="number" value={salaryAmount} placeholder="e.g. 45000" onChange={e => setSalaryAmount(e.target.value)} />
              </div>
              <div className="grid2">
                <div className="fg"><label>From Month</label><input value={salaryFrom} placeholder="01/2024" onChange={e => setSalaryFrom(e.target.value)} /></div>
                <div className="fg"><label>To Month</label><input value={salaryTo} placeholder="06/2024" onChange={e => setSalaryTo(e.target.value)} /></div>
              </div>
              <div className="fg">
                <label>Salary Narration</label>
                <textarea className="salary-narr-input" value={salaryNarration} onChange={e => setSalaryNarration(e.target.value)} />
              </div>
              <div className="salary-random-row">
                <label className="salary-random-label">
                  <input type="checkbox" checked={addRandom} onChange={e => setAddRandom(e.target.checked)} />
                  <span>Add realistic random transactions (~12-18 per month)</span>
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
              📁 CSV
              <input type="file" accept=".csv" onChange={handleCsvUpload} style={{ display: 'none' }} />
            </label>
            <button className="add-row-btn" onClick={addRow}>+ Add Row</button>
            <button className="sample-btn" onClick={() => setTransactions(recalc(IDFC_SAMPLE_TRANSACTIONS, metadata.openingBalance))}>📥 Load Sample</button>
          </div>
        </div>
        <div className="txn-scroll">
          <table className="txn-input-tbl">
            <thead>
              <tr>
                <th style={{width:130}}>Date<br/><span style={{fontSize:9,fontWeight:400}}>(DD-MMM-YYYY)</span></th>
                <th style={{width:350}}>Particulars</th>
                <th style={{width:100}}>Cheque No</th>
                <th style={{width:100}}>Type</th>
                <th style={{width:120}}>Amount (₹)</th>
                <th style={{width:140}}>Balance</th>
                <th style={{width:40}}></th>
              </tr>
            </thead>
            <tbody>
              {transactions.map((t, idx) => (
                <tr key={t.id}>
                  <td><input value={t.date} onChange={e => updateTxs(idx, 'date', e.target.value)} /></td>
                  <td><textarea value={t.narration} onChange={e => updateTxs(idx, 'narration', e.target.value)} /></td>
                  <td><input value={t.refNo} onChange={e => updateTxs(idx, 'refNo', e.target.value)} /></td>
                  <td>
                    <select value={t.type} onChange={e => updateTxs(idx, 'type', e.target.value)}>
                      <option value="withdrawal">Withdrawal</option>
                      <option value="deposit">Deposit</option>
                    </select>
                  </td>
                  <td><input type="number" value={t.amount} onChange={e => updateTxs(idx, 'amount', parseFloat(e.target.value) || 0)} /></td>
                  <td><div className="balance-cell">{t.balance?.toLocaleString('en-IN', {minimumFractionDigits:2, maximumFractionDigits:2})}</div></td>
                  <td><button className="del-btn" onClick={() => delRow(idx)}>×</button></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="tip-bar">💡 Tip: IDFC dates should be in DD-MMM-YYYY format (e.g. 03-Jan-2024). Amounts auto-tally closing balance in real-time.</div>
      </section>
    </div>
  );
};
