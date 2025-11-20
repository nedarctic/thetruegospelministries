(()=>{var e={};e.id=92,e.ids=[92],e.modules={846:e=>{"use strict";e.exports=require("next/dist/compiled/next-server/app-page.runtime.prod.js")},1630:e=>{"use strict";e.exports=require("http")},1645:e=>{"use strict";e.exports=require("net")},1820:e=>{"use strict";e.exports=require("os")},3033:e=>{"use strict";e.exports=require("next/dist/server/app-render/work-unit-async-storage.external.js")},3295:e=>{"use strict";e.exports=require("next/dist/server/app-render/after-task-async-storage.external.js")},3873:e=>{"use strict";e.exports=require("path")},4075:e=>{"use strict";e.exports=require("zlib")},4631:e=>{"use strict";e.exports=require("tls")},4735:e=>{"use strict";e.exports=require("events")},4870:e=>{"use strict";e.exports=require("next/dist/compiled/next-server/app-route.runtime.prod.js")},4888:(e,t,r)=>{"use strict";r.a(e,async(e,s)=>{try{r.r(t),r.d(t,{POST:()=>c});var i=r(2190),o=r(8666),n=r(3870),a=r(9526),u=e([o]);async function c(e){try{let{name:t,email:r,message:s}=await e.json();if(!t||!r||!s)return i.NextResponse.json({message:"Missing required fields."},{status:400});let u=`
      CREATE TABLE IF NOT EXISTS Connections (
        id UUID PRIMARY KEY,
        name TEXT NOT NULL,
        email TEXT NOT NULL,
        message TEXT NOT NULL,
        createdAt TIMESTAMPTZ DEFAULT NOW()
      );
    `;await o.A.query(u);let c=(0,n.A)(),p=`
      INSERT INTO Connections (id, name, email, message)
      VALUES ($1, $2, $3, $4)
      RETURNING *;
    `,l=await o.A.query(p,[c,t,r,s]),d=a.createTransport({host:"mail.thetruegospelministries.org",port:465,secure:!0,auth:{user:"connect@thetruegospelministries.org",pass:"puJcmW,KDDoN65V8"}});return await d.sendMail({from:'"The True Gospel Ministries" <connect@thetruegospelministries.org>',to:r,subject:"We've Received Your Message",text:`Hello ${t},

Thank you for reaching out to The True Gospel Ministries. We’ve received your message and someone from our team will respond as soon as possible.

Your Message: ${s}

Grace and Peace,
The True Gospel Ministries
`}),await d.sendMail({from:'"The True Gospel Ministries" <connect@thetruegospelministries.org>',to:["admin@thetruegospelministries.org","justkimtai@gmail.com"],subject:`📥 New Connection Submission - ${t}`,text:`A new connection message was submitted.

Name: ${t}
Email: ${r}
Message: ${s}

- TGM Server
`}),i.NextResponse.json({success:!0,data:l.rows[0]})}catch(e){return console.error("Connect With Us API Error:",e),i.NextResponse.json({error:"Internal Server Error"},{status:500})}}o=(u.then?(await u)():u)[0],s()}catch(e){s(e)}})},4939:e=>{"use strict";e.exports=import("pg")},5511:e=>{"use strict";e.exports=require("crypto")},5591:e=>{"use strict";e.exports=require("https")},6487:()=>{},7366:e=>{"use strict";e.exports=require("dns")},7910:e=>{"use strict";e.exports=require("stream")},8335:()=>{},8354:e=>{"use strict";e.exports=require("util")},8666:(e,t,r)=>{"use strict";r.a(e,async(e,s)=>{try{r.d(t,{A:()=>n});var i=r(4939),o=e([i]);let n=new(i=(o.then?(await o)():o)[0]).Pool({user:"thetrueg_admin",host:"localhost",database:"thetrueg_db",password:"JVEcxi?@mv%^y)6B",port:5432});s()}catch(e){s(e)}})},9021:e=>{"use strict";e.exports=require("fs")},9294:e=>{"use strict";e.exports=require("next/dist/server/app-render/work-async-storage.external.js")},9455:(e,t,r)=>{"use strict";r.a(e,async(e,s)=>{try{r.r(t),r.d(t,{patchFetch:()=>c,routeModule:()=>p,serverHooks:()=>m,workAsyncStorage:()=>l,workUnitAsyncStorage:()=>d});var i=r(6559),o=r(8088),n=r(7719),a=r(4888),u=e([a]);a=(u.then?(await u)():u)[0];let p=new i.AppRouteRouteModule({definition:{kind:o.RouteKind.APP_ROUTE,page:"/api/connect/route",pathname:"/api/connect",filename:"route",bundlePath:"app/api/connect/route"},resolvedPagePath:"/home/ubuntu22/thetruegospelministries/src/app/api/connect/route.tsx",nextConfigOutput:"standalone",userland:a}),{workAsyncStorage:l,workUnitAsyncStorage:d,serverHooks:m}=p;function c(){return(0,n.patchFetch)({workAsyncStorage:l,workUnitAsyncStorage:d})}s()}catch(e){s(e)}})},9551:e=>{"use strict";e.exports=require("url")},9646:e=>{"use strict";e.exports=require("child_process")}};var t=require("../../../webpack-runtime.js");t.C(e);var r=e=>t(t.s=e),s=t.X(0,[447,580,165],()=>r(9455));module.exports=s})();