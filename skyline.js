/* Dubai at dusk. Draw at low resolution to keep each window a single pixel. */
{
 const c=document.querySelector('#sky').getContext('2d');
 let seed=88;
 function random(n){seed=seed*16807%2147483647;return Math.floor(seed*n/2147483647)}
 function box(x,y,w,h,color){c.fillStyle=color;c.fillRect(x,y,w,h)}
 const sky=c.createLinearGradient(0,0,0,181);
 ['#101126','#22204d','#493685','#a658a1','#ff9685','#ffcd8d'].forEach((v,i)=>sky.addColorStop(i/5,v));
 box(0,0,640,220,sky);
 for(let i=0;i<190;i++){
   const x=random(640),y=random(110);
   box(x,y,1,1,'#fff5e3aa');
   if(i%13===0){box(x-1,y,3,1,'#fff5e3aa');box(x,y-1,1,3,'#fff5e3aa')}
 }
 const glow=c.createRadialGradient(476,116,30,476,116,113);
 glow.addColorStop(0,'#ff966899');glow.addColorStop(1,'#ff726000');box(325,0,315,181,glow);
 for(let y=-39;y<=39;y++){
   const w=Math.round(Math.sqrt(39**2-y*y));
   if(y>5&&y%6===0)continue;
   box(476-w,115+y,w*2,1,y<0?'#ffe7a3':'#ffbe86')
 }
 for(let i=0;i<43;i++){
   const x=random(640),y=55+random(83);
   for(let j=0;j<5;j++)box(x+random(40),y+random(5),random(40),1+random(2),i%2?'#ffacaa44':'#81549166')
 }
 function tower(x,y,w,tone,lit){
   box(x,y,w,182-y,tone);
   box(x,y,2,182-y,'#c484ed44');
   box(x+2,y-2,w-4,2,tone);
   if(random(3)===1)box(x+3,y-8,1,9,tone);
   for(let a=x+2;a<x+w-1;a+=3)for(let b=y+2;b<180;b+=3){
     if(random(5)<2)box(a,b,random(2)+1,1,random(3)?lit:'#ffa882')
   }
 }
 for(let x=0;x<640;x+=6) tower(x,136+random(32),6+random(10),'#704679','#ffb6ba');
 for(let x=0;x<640;x+=11) tower(x,115+random(50)+(x>432&&x<504?20:0),8+random(12),'#392b62','#ab83cc');
 // Stepped spire
 box(525,18,1,148,'#211c49');box(525,17,1,1,'#ff997c');
 for(let i=0;i<12;i++){
   let x=524-i-(i%2),y=42+i*10;
   box(x,y,3+i*2,180-y,'#18183c');
   box(x,y,1,10,'#ffb697');
   box(x+1,y,1+i,10,'#463975');
   for(let j=1;j<10;j+=2)box(x+1,y+j,1+i*2,1,random(3)?'#8978c7':'#ffbc98');
 }
 for(let x of [361,382,406,551,584,610,630]){
   const y=82+random(47);
   tower(x,y,15,'#211d48','#a49efb');box(x+1,y,1,181-y,'#e89bab');
   box(x+4,y-6,7,5,'#28204e');box(x+2,y,11,1,'#fcaf93')
 }
 for(let x=0;x<640;x+=12)tower(x,148+random(28),12+random(12),'#131532','#756aa6');
 box(0,181,640,39,'#151633');
 for(let i=0;i<1500;i++){
   const x=random(640),y=random(37);
   box(x,182+y,1+random(9),1,Math.abs(x-470)<random(41)?'#ffab8c99':random(4)?'#514d9055':'#ad83fe66')
 }
 for(let i=0;i<150;i++)box(random(640),181,random(4),1,'#ffca96');
 // Foreground promenade
 for(let x=0;x<640;x+=32)box(x,201,2,19,'#080c20');
 box(0,201,640,2,'#080c20');box(0,216,640,4,'#080c20')
}

