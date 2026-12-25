const facts=[
 ['Amazon · 2017–2025','amazon global watch results revenue scale growth career experience leadership','Sid launched Global Store in 2020 and grew it to a $250M program with $20M in operating profit. At Amazon he also grew the analog watch category by 32% year over year in 2019.'],
 ['Founder · D2C','brands sold founder shopify perfume ecommerce exit stores d2c','Sid sold his Shopify perfume brand for 2.5 times annual net profit in 2025. He also grew an Australian jewellery store to a 20% net margin in three months.'],
 ['Ecomvest · Technical Director','current role job now ecomvest technical director sales','At Ecomvest, Sid built EcomvestHQ for profit reporting, AI content creation and sales tracking. He connected lead capture and follow-up to the sales pipeline.'],
 ['Products · AI photography','ai projects product build built products generative photography tools skills','Sid built a product photography workflow that produced 90 images in under two hours. His other projects include Store P&L Analyst and a Shopify weekly review tool with optional AI summaries.'],
 ['Education and teaching','education study degree mba teach teaching college university iit school','Sid has an MBA in Finance from Bentley University and an engineering degree. He studied applied generative AI at Purdue and entrepreneurship at IIT Delhi, where he teaches business owners to use AI.'],
 ['DaddyTime','mobile ios android apps baby daddytime sleep','Sid built DaddyTime for iOS and Android. It uses sleep and feed logs to predict a baby’s next sleep window.'],
 ['Contact','contact email hire linkedin reach','Visit linkedin.com/in/sidkmr.'],
 ['Profile','who background about sid summary introduction yourself','Siddharth Kumar is a Dubai-based product builder, Technical Director at Ecomvest, former Amazon commercial leader and D2C founder.']
];
function lookup(q){
 const terms=new Set(q.toLowerCase().match(/[a-z0-9]+/g));
 const ranked=facts.map(([title,keys,body])=>({
   title,body,score:keys.split(' ').reduce((s,k)=>s+(terms.has(k)?(k==='sid'?0:k==='amazon'||k==='ecomvest'?4:1):0),0)
 })).sort((a,b)=>b.score-a.score);
 const best=ranked[0];
 return best.score?best.body+'\n\nSource · Sid’s portfolio / '+best.title:'I couldn’t match this to a portfolio topic. Try Amazon, AI projects, education or contact.';
}
function simulate(data,scenario='base'){
 let {idea,kind,budget,price,cost,fixed,units}=data;
 price=Math.round(price*100); cost=Math.round(cost*100); fixed*=100; budget*=100;
 if(scenario==='demand')units=Math.floor(units*.7+1e-8);
 if(scenario==='cost')cost=Math.round(cost*1.2);
 if(scenario==='price')price=Math.round(price*.85);
 const margin=price-cost, profit=margin*units-fixed;
 const target=margin>0?Math.ceil(fixed/margin):null;
 const money=c=>'AED '+(c/100).toLocaleString('en-US',{maximumFractionDigits:2});
 const test={
   Subscription:'Track renewals for two billing cycles before committing to inventory.',
   Retail:'Test one small batch and measure sell-through before reordering.',
   Software:'Measure paid activation and support time on the first cohort.'
 }[kind];
 const memo=[
   idea+' · '+kind,
   'Budget '+money(budget)+' · '+units+' monthly sales at '+money(price)+' each · '+money(cost)+' variable cost each · '+money(fixed)+' fixed monthly costs',
   'CEO / '+(profit>0?'Run a small pilot.':'Revise the plan.')+' '+test,
   'Finance / Monthly operating result '+money(profit)+'. '+(target?'Break-even at '+target+' sales per month.':'No break-even at this price. Each sale contributes '+money(margin)+'.'),
   'Marketing / '+(profit>0?'If acquisition is not included, spending another '+money(Math.floor(profit/units))+' per sale would use roughly all remaining profit.':'Avoid paid expansion until sales cover fixed costs.'),
   'Technology / '+(kind==='Software'?'Meter compute costs per active account.':kind==='Retail'?'Track returns by SKU and include handling in unit costs.':'Test failed payments and cancellation flows before scaling.'),
   'Investor / '+(profit<0?'At this loss rate the budget lasts '+(budget/-profit).toFixed(1)+' months.':profit===0?'There is no buffer for unexpected costs.':'A 30% drop in sales would leave '+money(margin*Math.floor(units*.7+1e-8)-fixed)+' per month.'),
   'Illustrative model. Assumes constant monthly volume and full budget available. Excludes taxes, financing and upfront spending.'
 ].join('\n\n');
 return {profit,target,memo};
}
if(typeof module!=='undefined')module.exports={simulate,lookup};

