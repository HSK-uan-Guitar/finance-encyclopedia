// TWD. 115–116 income years and 115–116 estate/gift events.
// Each row is [inclusive upper limit, percentage, progressive difference].
// Official tables are linked under #read/income, #read/estate and #read/gift.
const TaiwanTax = (() => {
  const income = [[610000,5,0],[1380000,12,42700],[2770000,20,153100],
    [5190000,30,430100],[Infinity,40,949100]];
  const estate = [[56210000,10,0],[112420000,15,2810500],[Infinity,20,8431500]];
  const gift = [[28110000,10,0],[56210000,15,1405500],[Infinity,20,4216000]];
  const allowances = {115:{estate:13330000,gift:2440000},116:{estate:14920000,gift:2730000}};
  function progressive(amount, rows = income) {
    const net = Math.max(0, amount);
    const [, rate, offset] = rows.find(([limit]) => net <= limit);
    return Math.round(net * rate / 100) - offset;
  }
  function dividends(before, total) {
    const credit = Math.min(80000, Math.round(total * 85 / 1000));
    const increase = progressive(before + total) - progressive(before);
    return {increase, credit, combined:increase-credit, separate:Math.round(total * 28 / 100)};
  }
  function premium(payment) {
    return payment < 20000 ? 0 : Math.round(Math.min(payment,10000000) * 211 / 10000);
  }
  function transfer(year, kind, gross, deductions) {
    const exempt = allowances[year][kind];
    const net = Math.max(0,gross-deductions-exempt);
    return {exempt, net, tax: progressive(net,kind === 'gift' ? gift : estate)};
  }
  return {progressive, dividends, premium, transfer};
})();
