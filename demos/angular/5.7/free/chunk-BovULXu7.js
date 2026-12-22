import{t as E}from"./chunk-quTrUvb-.js";import{t as c}from"./chunk-BY_9wwqj.js";import{$ as Jn,$t as S,Dt as O,Er as h,Fr as ii,Gt as Qae,Ii as tle,Mt as Oe,Qn as ce,Ti as ri,V as Hi,Vi as ue,_ as DU,ct as L,gn as Wn,gt as Mf,i as A,k as F$1,kn as Za,kr as hU,ln as UU,lt as Ld,ot as Kn,pa as ye,pn as Vle,qn as bn,sa as xe,t as $$1,vn as Xa,wn as Yae,wt as Nr}from"./main-LBLQAUVY.js";function N(t,a){if(t&1){let o=Nr();ye(0,`
                `),F$1(1,`button`,19),ue(`click`,function(){Wn(o),O();let y=xe(24);return Kn(y.toggleItem())}),ye(2,`
                  Accordion item #0
                `),L(),ye(3,`
              `)}if(t&2){O();let o=xe(24);S(),$$1(`collapsed`,!o.visible)}}function F(t,a){if(t&1&&(ye(0,`
                `),Oe(1,`div`,20),ye(2,`
              `)),t&2){let o=O();S(),$$1(`innerHTML`,o.getAccordionBodyText(`first`),Ld)(`gradient`,!0)}}function j(t,a){if(t&1){let o=Nr();ye(0,`
                `),F$1(1,`button`,21),ue(`click`,function(){Wn(o),O();let y=xe(32);return Kn(y.toggleItem())}),ye(2,`
                  Accordion item #1
                `),L(),ye(3,`
              `)}if(t&2){O();let o=xe(32);S(),$$1(`collapsed`,!o.visible)}}function P(t,a){t&1&&(ye(0,`
                `),F$1(1,`div`,22),ye(2,`
                  `),F$1(3,`strong`),ye(4,`This is the
                    `),F$1(5,`mark`),ye(6,`#second`),L(),ye(7,`
                    item accordion body.`),L(),ye(8,` It is hidden by
                  default, until the collapse plugin adds the appropriate classes that we use to
                  style each element. These classes control the overall appearance, as well as
                  the showing and hiding via CSS transitions. You can modify any of this with
                  custom CSS or overriding our default variables. It's also worth noting
                  that just about any HTML can go within the `),F$1(9,`code`),ye(10,`.accordion-body`),L(),ye(11,`,
                  though the transition does limit overflow.
                `),L(),ye(12,`
              `))}function Y(t,a){if(t&1){let o=Nr();ye(0,`
                `),F$1(1,`button`,21),ue(`click`,function(){Wn(o),O();let y=xe(40);return Kn(y.toggleItem())}),ye(2,`
                  Accordion item #2
                `),L(),ye(3,`
              `)}if(t&2){O();let o=xe(40);S(),$$1(`collapsed`,!o.visible)}}function R(t,a){if(t&1&&(ye(0,`
                `),F$1(1,`div`,22),ye(2,`
                  `),Oe(3,`span`,23),ye(4,`
                `),L(),ye(5,`
              `)),t&2){let o=O();S(3),$$1(`innerHTML`,o.getAccordionBodyText(`third`),Ld)}}function q(t,a){t&1&&ye(0,`
                Accordion item #0
              `)}function G(t,a){if(t&1&&(ye(0,`
                `),Oe(1,`span`,23),ye(2,`
              `)),t&2){let o=O();S(),$$1(`innerHTML`,o.getAccordionBodyText(`first`),Ld)}}function J(t,a){t&1&&ye(0,`
                Accordion item #1
              `)}function K(t,a){if(t&1&&(ye(0,`
                `),Oe(1,`span`,23),ye(2,`
              `)),t&2){let o=O();S(),$$1(`innerHTML`,o.getAccordionBodyText(`second`),Ld)}}function Q(t,a){t&1&&ye(0,`
                Accordion item #2
              `)}function U(t,a){if(t&1&&(ye(0,`
                `),Oe(1,`span`,23),ye(2,`
              `)),t&2){let o=O();S(),$$1(`innerHTML`,o.getAccordionBodyText(`third`),Ld)}}function W(t,a){if(t&1&&ye(0),t&2){let o=O().$index;Jn(`
                  Custom Accordion item #`,o,`
                `)}}function X(t,a){if(t&1&&(ye(0,`
                  `),F$1(1,`small`)(2,`i`),ye(3),L()(),ye(4,`
                  `),Oe(5,`span`,23),ye(6,`
                `)),t&2){let o=O().$index,x=O();S(3),Jn(``,o,`.`),S(2),$$1(`innerHTML`,x.getAccordionBodyText(o),Ld)}}function Z(t,a){if(t&1&&(ye(0,`
              `),F$1(1,`c-accordion-item`,9),ye(2,`
                `),ce(3,W,1,1,`ng-template`,15),ye(4,`
                `),ce(5,X,7,2,`ng-template`,16),ye(6,`
              `),L(),ye(7,`
            `)),t&2){let o=a.$index;S(),$$1(`visible`,o===1)}}var $=class t{constructor(){this.sanitizer=h(Mf);this.items=[1,2,3,4]}getAccordionBodyText(a){let o=`
      <strong>This is the <mark>#${a}</mark> item accordion body.</strong> It is hidden by
      default, until the collapse plugin adds the appropriate classes that we use to
      style each element. These classes control the overall appearance, as well as
      the showing and hiding via CSS transitions. You can modify any of this with
      custom CSS or overriding our default variables. It&#39;s also worth noting
      that just about any HTML can go within the <code>.accordion-body</code>,
      though the transition does limit overflow.
    `;return this.sanitizer.bypassSecurityTrustHtml(o)}static{this.ɵfac=function(o){return new(o||t)}}static{this.ɵcmp=A({type:t,selectors:[[`app-accordions`]],decls:126,vars:5,consts:[[`item0`,`cAccordionItem`],[`item1`,`cAccordionItem`],[`item2`,`cAccordionItem`],[`xs`,`12`],[`href`,`components/accordion`,`title`,`Accordion`],[1,`mb-4`],[1,`text-body-secondary`,`small`],[`href`,`components/accordion`],[1,`shadow`,`rounded-2`,3,`alwaysOpen`],[3,`visible`],[`cTemplateId`,`accordionHeaderTemplate`],[`cTemplateId`,`accordionBodyTemplate`],[`href`,`components/accordion#flush`],[3,`flush`],[`visible`,``],[`cTemplateId`,`accordionHeader`],[`cTemplateId`,`accordionBody`],[`href`,`components/accordion#always-open`],[`alwaysOpen`,``,1,`shadow`,`accordion-custom`,`rounded-2`],[`cAccordionButton`,``,`cBgColor`,`info`,3,`click`,`collapsed`],[`cBgColor`,`info`,1,`accordion-body`,3,`innerHTML`,`gradient`],[`cAccordionButton`,``,3,`click`,`collapsed`],[1,`accordion-body`],[3,`innerHTML`]],template:function(o,x){o&1&&(F$1(0,`c-row`),ye(1,`
  `),F$1(2,`c-col`,3),ye(3,`
    `),Oe(4,`app-docs-components`,4),ye(5,`
    `),F$1(6,`c-card`,5),ye(7,`
      `),F$1(8,`c-card-header`),ye(9,`
        `),F$1(10,`strong`),ye(11,`Angular Accordion`),L(),ye(12,`
      `),L(),ye(13,`
      `),F$1(14,`c-card-body`),ye(15,`
        `),F$1(16,`p`,6),ye(17,`
          Click the accordions below to expand/collapse the accordion content.
        `),L(),ye(18,`
        `),F$1(19,`app-docs-example`,7),ye(20,`
          `),F$1(21,`c-accordion`,8),ye(22,`
            `),F$1(23,`c-accordion-item`,9,0),ye(25,`
              `),ce(26,N,4,1,`ng-template`,10),ye(27,`
              `),ce(28,F,3,2,`ng-template`,11),ye(29,`
            `),L(),ye(30,`
            `),F$1(31,`c-accordion-item`,9,1),ye(33,`
              `),ce(34,j,4,1,`ng-template`,10),ye(35,`
              `),ce(36,P,13,0,`ng-template`,11),ye(37,`
            `),L(),ye(38,`
            `),F$1(39,`c-accordion-item`,9,2),ye(41,`
              `),ce(42,Y,4,1,`ng-template`,10),ye(43,`
              `),ce(44,R,6,1,`ng-template`,11),ye(45,`
            `),L(),ye(46,`
          `),L(),ye(47,`
        `),L(),ye(48,`
      `),L(),ye(49,`
    `),L(),ye(50,`
    `),F$1(51,`c-card`,5),ye(52,`
      `),F$1(53,`c-card-header`),ye(54,`
        `),F$1(55,`strong`),ye(56,`Angular Accordion`),L(),ye(57,` flush
      `),L(),ye(58,`
      `),F$1(59,`c-card-body`),ye(60,`
        `),F$1(61,`p`,6),ye(62,`
          Add `),F$1(63,`code`),ye(64,`flush`),L(),ye(65,` to remove the default `),F$1(66,`code`),ye(67,`background-color`),L(),ye(68,`, some
          borders, and some rounded corners to render accordions edge-to-edge with their parent
          container.
        `),L(),ye(69,`
        `),F$1(70,`app-docs-example`,12),ye(71,`
          `),F$1(72,`c-accordion`,13),ye(73,`
            `),F$1(74,`c-accordion-item`,14),ye(75,`
              `),ce(76,q,1,0,`ng-template`,15),ye(77,`
              `),ce(78,G,3,1,`ng-template`,16),ye(79,`
            `),L(),ye(80,`
            `),F$1(81,`c-accordion-item`),ye(82,`
              `),ce(83,J,1,0,`ng-template`,15),ye(84,`
              `),ce(85,K,3,1,`ng-template`,16),ye(86,`
            `),L(),ye(87,`
            `),F$1(88,`c-accordion-item`),ye(89,`
              `),ce(90,Q,1,0,`ng-template`,15),ye(91,`
              `),ce(92,U,3,1,`ng-template`,16),ye(93,`
            `),L(),ye(94,`
          `),L(),ye(95,`
        `),L(),ye(96,`
      `),L(),ye(97,`
    `),L(),ye(98,`
    `),F$1(99,`c-card`,5),ye(100,`
      `),F$1(101,`c-card-header`),ye(102,`
        `),F$1(103,`strong`),ye(104,`Angular Accordion`),L(),ye(105,` alwaysOpen
      `),L(),ye(106,`
      `),F$1(107,`c-card-body`),ye(108,`
        `),F$1(109,`p`,6),ye(110,`
          Add `),F$1(111,`code`),ye(112,`alwaysOpen`),L(),ye(113,` property to make accordion items stay open when another
          item is opened.
        `),L(),ye(114,`
        `),F$1(115,`app-docs-example`,17),ye(116,`
          `),F$1(117,`c-accordion`,18),ye(118,`
            `),ri(119,Z,8,1,null,null,Hi),L(),ye(121,`
        `),L(),ye(122,`
      `),L(),ye(123,`
    `),L(),ye(124,`
  `),L(),ye(125,`
`),L()),o&2&&(S(21),$$1(`alwaysOpen`,!1),S(2),$$1(`visible`,!1),S(8),$$1(`visible`,!1),S(8),$$1(`visible`,!1),S(33),$$1(`flush`,!0),S(47),ii(x.items))},dependencies:[Vle,UU,Za,DU,Xa,E,Yae,Qae,bn,hU,tle,c],styles:[`[_nghost-%COMP%]     .accordion-custom .accordion-button{background-color:var(--%NS%cui-dark);color:var(--%NS%cui-white)}[_nghost-%COMP%]     .accordion-custom .accordion-button:after{--%NS%cui-accordion-btn-icon: url("data:image/svg+xml,%3csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 16 16' fill='rgba%28255, 255, 255, 0.87%29'%3e%3cpath fill-rule='evenodd' d='M1.646 4.646a.5.5 0 0 1 .708 0L8 10.293l5.646-5.647a.5.5 0 0 1 .708.708l-6 6a.5.5 0 0 1-.708 0l-6-6a.5.5 0 0 1 0-.708z'/%3e%3c/svg%3e");--%NS%cui-accordion-btn-active-icon: url("data:image/svg+xml,%3csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 16 16' fill='rgba%28255, 255, 255, 0.87%29'%3e%3cpath fill-rule='evenodd' d='M1.646 4.646a.5.5 0 0 1 .708 0L8 10.293l5.646-5.647a.5.5 0 0 1 .708.708l-6 6a.5.5 0 0 1-.708 0l-6-6a.5.5 0 0 1 0-.708z'/%3e%3c/svg%3e")}`]})}};export{$ as AccordionsComponent};