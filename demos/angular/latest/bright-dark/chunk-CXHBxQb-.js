import"./chunk-B2XvlwvJ.js";import"./chunk-AfW_uq7t.js";import{t as $$1}from"./chunk-h2adk7tt.js";import{t as c}from"./chunk-De3hCG7w.js";import{Da as ff,Fa as hu,Ga as lm,H as K2,Ha as km,Ji as UT,Jn as q2,K as LV,Kn as py,Mo as zC,Mt as X2,Ni as QT,O as Fr,Oi as Nm,Pi as QV,Sn as i1,Ta as eC,Tn as j2,Tt as Uy,Ua as lC,Va as kC,Wi as St,Zi as Vm,Zn as qy,_a as cC,do as qm,fa as ao,gi as GT,io as pw,jr as Jt,ko as xm,kt as W2,ln as ed,ma as ay,ni as Am,oa as ZT,ot as Q0,qa as mt,ro as pf,so as qT,u as $y,ua as a_,vo as tC,vr as xo,vt as T1,wr as z2,xa as cs,yi as Hb,z as Io}from"./main-DXEJTZZI.js";var pe=[`stepTpl`];var $=()=>({$implicit:1});var le=()=>({$implicit:2});function me(r,p){r&1&&km(0)}function ce(r,p){r&1&&km(0)}function se(r,p){r&1&&km(0)}function de(r,p){if(r&1){let n=eC();kC(0,`
              `),cs(1,`button`,17),Vm(`click`,function(){ff(n),tC();let c=lC(24);return pf(c.reset())}),kC(2,`Reset`),hu(),kC(3,`
            `)}}function ue(r,p){if(r&1){let n=eC();kC(0,`
                `),cs(1,`button`,18),Vm(`click`,function(){ff(n),tC(2);let c=lC(24);return pf(c.prev())}),kC(2,`Prev`),hu(),kC(3,`
              `)}}function xe(r,p){if(r&1){let n=eC();kC(0,`
                `),cs(1,`button`,19),Vm(`click`,function(){ff(n),tC(2);let c=lC(24);return pf(c.next())}),kC(2,`Next`),hu(),kC(3,`
              `)}}function ye(r,p){if(r&1){let n=eC();kC(0,`
                `),cs(1,`button`,20),Vm(`click`,function(){ff(n),tC(2);let c=lC(24);return pf(c.finish())}),kC(2,`Finish`),hu(),kC(3,`
              `)}}function _e(r,p){if(r&1&&(kC(0,`
              `),UT(1,ue,4,0),UT(2,xe,4,0),UT(3,ye,4,0)),r&2){tC();let n=lC(24);pw(),qT(n.activeStepIndex()>0?1:-1),pw(),qT(n.activeStepIndex()<n.stepsCount()-1?2:-1),pw(),qT(n.activeStepIndex()===n.stepsCount()-1?3:-1)}}function fe(r,p){r&1&&kC(0,`
                All steps have been completed.
              `)}function Ce(r,p){if(r&1&&kC(0),r&2){tC();let n=lC(24);ay(`
                current step: `,n.activeStepIndex()+1,` / `,n.stepsCount(),`
              `)}}function Se(r,p){if(r&1&&(kC(0,`
                `),Am(1,`c-stepper-step`,21),kC(2,`
              `)),r&2){let n=p.$implicit;pw(),xm(`label`,n)}}function ve(r,p){r&1&&km(0)}function be(r,p){if(r&1&&(kC(0,`
                `),cs(1,`c-stepper-step`,21),kC(2,`
                  `),lm(3,ve,1,0,`ng-container`,11),kC(4,`
                `),hu(),kC(5,`
              `)),r&2){let n=p.$implicit;pw(),xm(`label`,n.label),pw(2),xm(`ngTemplateOutlet`,n.template)(`ngTemplateOutletContext`,zC(3,le))}}function ge(r,p){if(r&1&&(cs(0,`form`,22)(1,`c-row`,23)(2,`c-col`,24)(3,`label`,25),kC(4,`First name`),hu(),Am(5,`input`,26),hu(),cs(6,`c-col`,24)(7,`label`,25),kC(8,`Last name`),hu(),Am(9,`input`,26),hu(),cs(10,`c-col`,24)(11,`label`,25),kC(12,`Username`),hu(),cs(13,`c-input-group`)(14,`span`,27),kC(15,`@`),hu(),Am(16,`input`,28),hu()()()()),r&2){let n=p.$implicit;pw(2),xm(`md`,4),pw(),xm(`for`,`userFirstName-0${n}`),pw(2),xm(`id`,`userFirstName-0${n}`),pw(),xm(`md`,4),pw(),xm(`for`,`userLastName-0${n}`),pw(2),xm(`id`,`userLastName-0${n}`),pw(),xm(`md`,4),pw(),xm(`for`,`userName-0${n}`),pw(3),xm(`id`,`basic-addon-0${n}`),pw(2),xm(`id`,`userName-0${n}`),Nm(`aria-describedby`,`basic-addon-0${n}`)}}function Ee(r,p){if(r&1&&(cs(0,`form`,22)(1,`c-row`,23)(2,`c-col`,24)(3,`label`,25),kC(4,`City`),hu(),Am(5,`input`,26),hu(),cs(6,`c-col`,24)(7,`label`,25),kC(8,`State`),hu(),cs(9,`select`,29)(10,`option`),kC(11,`Choose...`),hu(),cs(12,`option`,30),kC(13,`...`),hu()()(),cs(14,`c-col`,24)(15,`label`,25),kC(16,`Zip`),hu(),Am(17,`input`,26),hu()()()),r&2){let n=p.$implicit;pw(2),xm(`md`,6),pw(),xm(`for`,`userCity-0${n}`),pw(2),xm(`id`,`userCity-0${n}`),pw(),xm(`md`,3),pw(),xm(`for`,`userState-0${n}`),pw(2),xm(`id`,`userState-0${n}`),pw(5),xm(`md`,3),pw(),xm(`for`,`userZip-0${n}`),pw(2),xm(`id`,`userZip-0${n}`)}}function he(r,p){if(r&1&&(cs(0,`form`,22)(1,`c-row`,31)(2,`c-col`,24)(3,`label`,25),kC(4,`Email`),hu(),Am(5,`input`,32),hu(),cs(6,`c-col`,24)(7,`label`,25),kC(8,`Password`),hu(),Am(9,`input`,33),hu(),cs(10,`c-col`)(11,`c-form-check`),Am(12,`input`,34),cs(13,`label`,35),kC(14,`Agree to terms and conditions`),hu()()()()()),r&2){let n=p.$implicit;pw(2),xm(`md`,6),pw(),xm(`for`,`userEmail-0${n}`),pw(2),xm(`id`,`userEmail-0${n}`),pw(),xm(`md`,6),pw(),xm(`for`,`userPassword-0${n}`),pw(2),xm(`id`,`userPassword-0${n}`),pw(3),xm(`id`,`userAgree-0${n}`),pw(),xm(`for`,`userAgree-0${n}`)}}var re=class r{constructor(){this.finished=St(!1);this.labels=[`Step 1`,`Step 2`,`Step 3`];this.stepTemplates=QV(`stepTpl`,{read:ao});this.steps=mt(()=>this.stepTemplates().map((n,m)=>({label:`Step ${m+1}`,template:n})))}handleReset(){console.log(`- handleReset`),this.finished.set(!1)}handleFinish(p){console.log(`- handleFinish`,p),this.finished.set(p)}static{this.ɵfac=function(n){return new(n||r)}}static{this.ɵcmp=Hb({type:r,selectors:[[`app-steppers`]],viewQuery:function(n,m){n&1&&qm(m.stepTemplates,pe,5,ao),n&2&&cC()},decls:131,vars:11,consts:[[`stepper`,``],[`step1`,``,`stepTpl`,``],[`step2`,``,`stepTpl`,``],[`step3`,``,`stepTpl`,``],[`xs`,`12`],[`href`,`forms/stepper/`],[1,`mb-4`],[1,`text-body-secondary`,`small`],[1,`bg-body`,`border`,`rounded`,`p-3`],[3,`finished`,`onReset`],[`label`,`Step 1`],[4,`ngTemplateOutlet`,`ngTemplateOutletContext`],[`label`,`Step 2`],[`href`,`forms/stepper/#vertical-indicator`],[`stepButtonLayout`,`vertical`],[`href`,`forms/stepper/#vertical-layout`],[`layout`,`vertical`],[`cButton`,``,`color`,`danger`,3,`click`],[`cButton`,``,`color`,`secondary`,3,`click`],[`cButton`,``,`color`,`primary`,3,`click`],[`color`,`warning`,`cButton`,``,3,`click`],[3,`label`],[`cForm`,``],[1,`g-3`,`pb-5`],[3,`md`],[`cLabel`,``,3,`for`],[`cFormControl`,``,3,`id`],[`cInputGroupText`,``,3,`id`],[`aria-label`,`Username`,`autocomplete`,`off`,`cFormControl`,``,`placeholder`,`Username`,3,`id`],[`aria-label`,`State select`,`cSelect`,``,3,`id`],[`value`,`1`],[1,`g-3`,`pb-1`],[`cFormControl`,``,`type`,`email`,`autocomplete`,`email`,3,`id`],[`autocomplete`,`new-password`,`cFormPassword`,``,3,`id`],[`cFormCheckInput`,``,`required`,``,`type`,`checkbox`,3,`id`],[`cFormCheckLabel`,``,3,`for`]],template:function(n,m){if(n&1&&(cs(0,`c-row`),kC(1,`
  `),cs(2,`c-col`,4),kC(3,`
    `),Am(4,`app-docs-components`,5),kC(5,`
    `),cs(6,`c-card`,6),kC(7,`
      `),cs(8,`c-card-header`),kC(9,`
        `),cs(10,`strong`),kC(11,`Angular Stepper Component`),hu(),kC(12,`
      `),hu(),kC(13,`
      `),cs(14,`c-card-body`),kC(15,`
        `),cs(16,`p`,7),kC(17,`
          The Angular Stepper component helps you build intuitive, multi-step form experiences (Form Wizards) for your Angular applications. It supports horizontal and vertical layouts, built-in form validation, custom indicators, and seamless integration with any Angular forms.
        `),hu(),kC(18,`
        `),cs(19,`app-docs-example`,5),kC(20,`
          `),cs(21,`div`,8),kC(22,`
            `),cs(23,`c-stepper`,9,0),Vm(`finished`,function(E){return m.handleFinish(E)})(`onReset`,function(){return m.handleReset()}),kC(25,`
              `),cs(26,`c-stepper-step`,10),kC(27,`
                `),lm(28,me,1,0,`ng-container`,11),kC(29,`
              `),hu(),kC(30,`
              `),cs(31,`c-stepper-step`,12),kC(32,`
                `),lm(33,ce,1,0,`ng-container`,11),kC(34,`
              `),hu(),kC(35,`
              `),cs(36,`c-stepper-step`,12),kC(37,`
                `),lm(38,se,1,0,`ng-container`,11),kC(39,`
              `),hu(),kC(40,`
            `),hu(),kC(41,`
            `),Am(42,`hr`),kC(43,`
            `),UT(44,de,4,0)(45,_e,4,3),Am(46,`hr`),kC(47,`
            `),cs(48,`p`),kC(49,`
              `),UT(50,fe,1,0)(51,Ce,1,2),hu(),kC(52,`
          `),hu(),kC(53,`
        `),hu(),kC(54,`
      `),hu(),kC(55,`
    `),hu(),kC(56,`
    `),cs(57,`c-card`,6),kC(58,`
      `),cs(59,`c-card-header`),kC(60,`
        `),cs(61,`strong`),kC(62,`Angular Stepper Component`),hu(),kC(63,` `),cs(64,`small`),kC(65,`Vertical indicator`),hu(),kC(66,`
      `),hu(),kC(67,`
      `),cs(68,`c-card-body`),kC(69,`
        `),cs(70,`p`,7),kC(71,`
          Display step indicators vertically above the labels using the `),cs(72,`code`),kC(73,`stepButtonLayout="vertical"`),hu(),kC(74,` prop.
        `),hu(),kC(75,`
        `),cs(76,`app-docs-example`,13),kC(77,`
          `),cs(78,`div`,8),kC(79,`
            `),cs(80,`c-stepper`,14),kC(81,`
              `),QT(82,Se,3,1,null,null,GT),hu(),kC(84,`
          `),hu(),kC(85,`
        `),hu(),kC(86,`
      `),hu(),kC(87,`
    `),hu(),kC(88,`
    `),cs(89,`c-card`,6),kC(90,`
      `),cs(91,`c-card-header`),kC(92,`
        `),cs(93,`strong`),kC(94,`Angular Stepper Component`),hu(),kC(95,` `),cs(96,`small`),kC(97,`Vertical indicator`),hu(),kC(98,`
      `),hu(),kC(99,`
      `),cs(100,`c-card-body`),kC(101,`
        `),cs(102,`p`,7),kC(103,`
          By using the `),cs(104,`code`),kC(105,`layout="vertical"`),hu(),kC(106,` prop, both the step indicators and the step content are stacked vertically. This layout is ideal for mobile devices or designs where vertical flow is preferred in a top-to-bottom progression. `),hu(),kC(107,`
        `),cs(108,`app-docs-example`,15),kC(109,`
          `),cs(110,`div`,8),kC(111,`
            `),cs(112,`c-stepper`,16),kC(113,`
              `),QT(114,be,6,4,null,null,GT),hu(),kC(116,`
          `),hu(),kC(117,`
        `),hu(),kC(118,`
      `),hu(),kC(119,`
    `),hu(),kC(120,`
  `),hu(),kC(121,`
`),hu(),lm(122,ge,17,11,`ng-template`,null,1,a_)(125,Ee,18,9,`ng-template`,null,2,a_)(128,he,15,8,`ng-template`,null,3,a_)),n&2){let c=lC(24),E=lC(123),ae=lC(126),oe=lC(129);pw(28),xm(`ngTemplateOutlet`,E)(`ngTemplateOutletContext`,zC(8,$)),pw(5),xm(`ngTemplateOutlet`,ae)(`ngTemplateOutletContext`,zC(9,$)),pw(5),xm(`ngTemplateOutlet`,oe)(`ngTemplateOutletContext`,zC(10,$)),pw(6),qT(c.finishing()?44:45),pw(6),qT(c.finishing()?50:51),pw(32),ZT(m.labels),pw(32),ZT(m.steps())}},dependencies:[LV,py,Fr,X2,T1,$y,ed,W2,Uy,z2,q2,qy,Q0,j2,Jt,K2,xo,Io,i1,c,$$1],encapsulation:2})}};export{re as SteppersComponent};