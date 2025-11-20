(()=>{var e={};e.id=34,e.ids=[34],e.modules={846:e=>{"use strict";e.exports=require("next/dist/compiled/next-server/app-page.runtime.prod.js")},1630:e=>{"use strict";e.exports=require("http")},1645:e=>{"use strict";e.exports=require("net")},1820:e=>{"use strict";e.exports=require("os")},3033:e=>{"use strict";e.exports=require("next/dist/server/app-render/work-unit-async-storage.external.js")},3295:e=>{"use strict";e.exports=require("next/dist/server/app-render/after-task-async-storage.external.js")},3873:e=>{"use strict";e.exports=require("path")},4075:e=>{"use strict";e.exports=require("zlib")},4631:e=>{"use strict";e.exports=require("tls")},4724:(e,t,r)=>{"use strict";r.a(e,async(e,s)=>{try{r.r(t),r.d(t,{POST:()=>p});var i=r(2190),o=r(8666),a=r(3870),n=r(9526),u=e([o]);async function p(e){try{let{name:t,email:r,interest:s,message:u}=await e.json();if(!t||!r||!s)return i.NextResponse.json({message:"Missing required fields."},{status:400});let p=`
      CREATE TABLE IF NOT EXISTS GetInvolved (
        id UUID PRIMARY KEY,
        name TEXT NOT NULL,
        email TEXT NOT NULL,
        interest TEXT NOT NULL,
        message TEXT,
        createdAt TIMESTAMPTZ DEFAULT NOW()
      );
    `;await o.A.query(p);let c=(0,a.A)(),l=`
      INSERT INTO GetInvolved (id, name, email, interest, message)
      VALUES ($1, $2, $3, $4, $5)
      RETURNING *;
    `,d=await o.A.query(l,[c,t,r,s,u||null]),m=n.createTransport({host:"mail.thetruegospelministries.org",port:465,secure:!0,auth:{user:"connect@thetruegospelministries.org",pass:"puJcmW,KDDoN65V8"}});return await m.sendMail({from:'"The True Gospel Ministries" <connect@thetruegospelministries.org>',to:r,subject:"We’ve Received Your Submission",text:`Hello ${t},

            Thank you for your willingness to get involved with The True Gospel Ministries.

            Area of Interest: ${s}
            Message: ${u||"No message submitted."}

            We will get back to you soon.

            Blessings,
            The True Gospel Ministries
            `}),await m.sendMail({from:'"The True Gospel Ministries" <connect@thetruegospelministries.org>',to:["admin@thetruegospelministries.org","justkimtai@gmail.com"],subject:`New Get Involved Submission - ${t}`,text:`A new "Get Involved" submission was received.

            Name: ${t}
            Email: ${r}
            Interest: ${s}
            Message: ${u||"None"}

            Visit the dashboard or check the database to view more.

            - TGM Server`}),i.NextResponse.json({success:!0,data:d.rows[0]})}catch(e){return console.error("Get Involved API Error:",e),i.NextResponse.json({error:"Internal Server Error"},{status:500})}}o=(u.then?(await u)():u)[0],s()}catch(e){s(e)}})},4735:e=>{"use strict";e.exports=require("events")},4870:e=>{"use strict";e.exports=require("next/dist/compiled/next-server/app-route.runtime.prod.js")},4939:e=>{"use strict";e.exports=import("pg")},5511:e=>{"use strict";e.exports=require("crypto")},5591:e=>{"use strict";e.exports=require("https")},6487:()=>{},6709:(e,t,r)=>{"use strict";r.a(e,async(e,s)=>{try{r.r(t),r.d(t,{patchFetch:()=>p,routeModule:()=>c,serverHooks:()=>m,workAsyncStorage:()=>l,workUnitAsyncStorage:()=>d});var i=r(6559),o=r(8088),a=r(7719),n=r(4724),u=e([n]);n=(u.then?(await u)():u)[0];let c=new i.AppRouteRouteModule({definition:{kind:o.RouteKind.APP_ROUTE,page:"/api/get-involved/route",pathname:"/api/get-involved",filename:"route",bundlePath:"app/api/get-involved/route"},resolvedPagePath:"/home/ubuntu22/thetruegospelministries/src/app/api/get-involved/route.tsx",nextConfigOutput:"standalone",userland:n}),{workAsyncStorage:l,workUnitAsyncStorage:d,serverHooks:m}=c;function p(){return(0,a.patchFetch)({workAsyncStorage:l,workUnitAsyncStorage:d})}s()}catch(e){s(e)}})},7366:e=>{"use strict";e.exports=require("dns")},7910:e=>{"use strict";e.exports=require("stream")},8335:()=>{},8354:e=>{"use strict";e.exports=require("util")},8666:(e,t,r)=>{"use strict";r.a(e,async(e,s)=>{try{r.d(t,{A:()=>a});var i=r(4939),o=e([i]);let a=new(i=(o.then?(await o)():o)[0]).Pool({user:"thetrueg_admin",host:"localhost",database:"thetrueg_db",password:"JVEcxi?@mv%^y)6B",port:5432});s()}catch(e){s(e)}})},9021:e=>{"use strict";e.exports=require("fs")},9294:e=>{"use strict";e.exports=require("next/dist/server/app-render/work-async-storage.external.js")},9551:e=>{"use strict";e.exports=require("url")},9646:e=>{"use strict";e.exports=require("child_process")}};var t=require("../../../webpack-runtime.js");t.C(e);var r=e=>t(t.s=e),s=t.X(0,[447,580,165],()=>r(6709));module.exports=s})();