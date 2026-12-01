import{t as E}from"./chunk-BLt3FQsT.js";import{t as c}from"./chunk-CXdC_GaG.js";import{Bt as S,C as E$1,Gt as U,It as RU,Ni as tE,Ot as Qa,Vt as Sle,Yn as dU,_t as Oe,h as Ce,i as A,ii as oL,it as L,pn as Ya,qn as cle,rr as eE,xt as P}from"./main-R4IOPQFF.js";var _=class x{constructor(){this.fruits=[{value:`apple`,label:`Apple`},{value:`banana`,label:`Banana`},{value:`cherry`,label:`Cherry`},{value:`date`,label:`Date`}];this.teams=[{value:`design`,label:`Design`},{value:`development`,label:`Development`},{value:`marketing`,label:`Marketing`},{value:`sales`,label:`Sales`}];this.sizes=[{value:`small`,label:`Small`},{value:`medium`,label:`Medium`},{value:`large`,label:`Large`}];this.selectedTeams=E$1([`development`,`sales`]);this.selectedSize=E$1([`small`]);this.selectedDepartments=E$1([`development`,`sales`]);this.filters=E$1([`Filter one`,`Filter two`,{value:`filter-three`,label:`Filter three`,disabled:!0}])}static{this.ɵfac=function(p){return new(p||x)}}static{this.ɵcmp=A({type:x,selectors:[[`app-chip-set`]],decls:146,vars:8,consts:[[`xs`,`12`],[`href`,`components/chip-set`,`title`,`Chip Set`],[1,`mb-4`],[1,`text-body-secondary`,`small`],[`href`,`components/chip-set#basic-chip-set`],[`aria-label`,`Fruits`,3,`chips`],[`href`,`components/chip-set#selectable-chips`],[`aria-label`,`Teams`,`selectable`,``,3,`selectedChange`,`chips`,`selected`],[`href`,`components/chip-set#single-selection`],[`aria-label`,`Size`,`selectable`,``,`selectionMode`,`single`,3,`selectedChange`,`chips`,`selected`],[`href`,`components/chip-set#filter-chips`],[`aria-label`,`Departments`,`filter`,``,3,`selectedChange`,`chips`,`selected`],[`href`,`components/chip-set#removable-chips`],[`aria-label`,`Removable filters`,`removable`,``,3,`chipsChange`,`chips`]],template:function(p,i){p&1&&(P(0,`c-row`),Ce(1,`
  `),P(2,`c-col`,0),Ce(3,`
    `),Oe(4,`app-docs-components`,1),Ce(5,`
    `),P(6,`c-card`,2),Ce(7,`
      `),P(8,`c-card-header`),Ce(9,`
        `),P(10,`strong`),Ce(11,`Angular Chip Set`),L(),Ce(12,` `),P(13,`small`),Ce(14,`Basic chip set`),L(),Ce(15,`
      `),L(),Ce(16,`
      `),P(17,`c-card-body`),Ce(18,`
        `),P(19,`p`,3),Ce(20,`
          Group multiple chips inside `),P(21,`code`),Ce(22,`c-chip-set`),L(),Ce(23,` and pass them through the
          `),P(24,`code`),Ce(25,`chips`),L(),Ce(26,` input. Once the chips are selectable or removable, the set gives them a
          single tab stop with arrow-key navigation.
        `),L(),Ce(27,`
        `),P(28,`app-docs-example`,4),Ce(29,`
          `),Oe(30,`c-chip-set`,5),Ce(31,`
        `),L(),Ce(32,`
      `),L(),Ce(33,`
    `),L(),Ce(34,`

    `),P(35,`c-card`,2),Ce(36,`
      `),P(37,`c-card-header`),Ce(38,`
        `),P(39,`strong`),Ce(40,`Angular Chip Set`),L(),Ce(41,` `),P(42,`small`),Ce(43,`Selectable chips`),L(),Ce(44,`
      `),L(),Ce(45,`
      `),P(46,`c-card-body`),Ce(47,`
        `),P(48,`p`,3),Ce(49,`
          Set `),P(50,`code`),Ce(51,`selectable`),L(),Ce(52,` on `),P(53,`code`),Ce(54,`c-chip-set`),L(),Ce(55,` to make every chip in the set
          selectable. With the default `),P(56,`code`),Ce(57,`selectionMode`),L(),Ce(58,` of `),P(59,`code`),Ce(60,`"multiple"`),L(),Ce(61,`, any
          number of chips can be active at once \u2014 useful for filters.
        `),L(),Ce(62,`
        `),P(63,`app-docs-example`,6),Ce(64,`
          `),P(65,`c-chip-set`,7),tE(`selectedChange`,function(l){return oL(i.selectedTeams,l)||(i.selectedTeams=l),l}),L(),Ce(66,`
        `),L(),Ce(67,`
        `),P(68,`p`,3),Ce(69,`
          Use `),P(70,`code`),Ce(71,`selectionMode="single"`),L(),Ce(72,` to allow only one selected chip at a time \u2014
          selecting a chip deselects its siblings. This is useful for choice chips.
        `),L(),Ce(73,`
        `),P(74,`app-docs-example`,8),Ce(75,`
          `),P(76,`c-chip-set`,9),tE(`selectedChange`,function(l){return oL(i.selectedSize,l)||(i.selectedSize=l),l}),L(),Ce(77,`
        `),L(),Ce(78,`
      `),L(),Ce(79,`
    `),L(),Ce(80,`
  `),L(),Ce(81,`

  `),P(82,`c-col`,0),Ce(83,`
    `),P(84,`c-card`,2),Ce(85,`
      `),P(86,`c-card-header`),Ce(87,`
        `),P(88,`strong`),Ce(89,`Angular Chip Set`),L(),Ce(90,` `),P(91,`small`),Ce(92,`Filter chips`),L(),Ce(93,`
      `),L(),Ce(94,`
      `),P(95,`c-card-body`),Ce(96,`
        `),P(97,`p`,3),Ce(98,`
          Add `),P(99,`code`),Ce(100,`filter`),L(),Ce(101,` to turn the chips into filter chips. A check icon is shown on each
          selected chip and removed when it is deselected. `),P(102,`code`),Ce(103,`filter`),L(),Ce(104,` implies
          `),P(105,`code`),Ce(106,`selectable`),L(),Ce(107,`, so you don't need to set both.
        `),L(),Ce(108,`
        `),P(109,`app-docs-example`,10),Ce(110,`
          `),P(111,`c-chip-set`,11),tE(`selectedChange`,function(l){return oL(i.selectedDepartments,l)||(i.selectedDepartments=l),l}),L(),Ce(112,`
        `),L(),Ce(113,`
      `),L(),Ce(114,`
    `),L(),Ce(115,`

    `),P(116,`c-card`,2),Ce(117,`
      `),P(118,`c-card-header`),Ce(119,`
        `),P(120,`strong`),Ce(121,`Angular Chip Set`),L(),Ce(122,` `),P(123,`small`),Ce(124,`Removable chips`),L(),Ce(125,`
      `),L(),Ce(126,`
      `),P(127,`c-card-body`),Ce(128,`
        `),P(129,`p`,3),Ce(130,`
          Set `),P(131,`code`),Ce(132,`removable`),L(),Ce(133,` to add a remove button to every chip. When a chip is removed,
          focus moves to a neighboring chip. Bind `),P(134,`code`),Ce(135,`[(chips)]`),L(),Ce(136,` to let the chip set remove
          chips from your list.
        `),L(),Ce(137,`
        `),P(138,`app-docs-example`,12),Ce(139,`
          `),P(140,`c-chip-set`,13),tE(`chipsChange`,function(l){return oL(i.filters,l)||(i.filters=l),l}),L(),Ce(141,`
        `),L(),Ce(142,`
      `),L(),Ce(143,`
    `),L(),Ce(144,`
  `),L(),Ce(145,`
`),L()),p&2&&(S(30),U(`chips`,i.fruits),S(35),U(`chips`,i.teams),eE(`selected`,i.selectedTeams),S(11),U(`chips`,i.sizes),eE(`selected`,i.selectedSize),S(35),U(`chips`,i.teams),eE(`selected`,i.selectedDepartments),S(29),eE(`chips`,i.filters))},dependencies:[Sle,RU,Ya,dU,Qa,E,c,cle],encapsulation:2})}};export{_ as AppChipSetComponent};