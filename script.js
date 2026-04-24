
function getAdvice(){
 let income=Number(document.getElementById('income').value);
 let expense=Number(document.getElementById('expense').value);
 let risk=document.getElementById('risk').value;
 let save=income-expense;
 let plan='Fixed Deposit';
 if(risk==='medium') plan='SIP Mutual Fund';
 if(risk==='high') plan='Index Fund + SIP';
 document.getElementById('result').innerHTML=
 `<h3>Recommendation</h3>
 <p>Monthly Savings: ₹${save}</p>
 <p>Emergency Fund: ₹${expense*6}</p>
 <p>Investment: ${plan}</p>
 <p>Logic: Based on your income, expenses and risk profile.</p>`;
}
