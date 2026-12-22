import"./chunk-5aCa4hGp.js";import"./chunk-DrefuK_A.js";import{t as $}from"./chunk-CBO1h6w3.js";import{t as c}from"./chunk-DVq_x4BF.js";import{Fa as hu,Ka as ly,M as H2,Mt as X2,Ra as jC,Sn as i1,Va as kC,Wi as St,io as pw,ko as xm,ni as Am,vr as xo,vt as T1,wo as uy,xa as cs,yi as Hb,z as Io}from"./main-C4HXYAOP.js";var _=class x{constructor(){this.fruits=[{value:`apple`,label:`Apple`},{value:`banana`,label:`Banana`},{value:`cherry`,label:`Cherry`},{value:`date`,label:`Date`}];this.teams=[{value:`design`,label:`Design`},{value:`development`,label:`Development`},{value:`marketing`,label:`Marketing`},{value:`sales`,label:`Sales`}];this.sizes=[{value:`small`,label:`Small`},{value:`medium`,label:`Medium`},{value:`large`,label:`Large`}];this.selectedTeams=St([`development`,`sales`]);this.selectedSize=St([`small`]);this.selectedDepartments=St([`development`,`sales`]);this.filters=St([`Filter one`,`Filter two`,{value:`filter-three`,label:`Filter three`,disabled:!0}])}static{this.ɵfac=function(p){return new(p||x)}}static{this.ɵcmp=Hb({type:x,selectors:[[`app-chip-set`]],decls:146,vars:8,consts:[[`xs`,`12`],[`href`,`components/chip-set`,`title`,`Chip Set`],[1,`mb-4`],[1,`text-body-secondary`,`small`],[`href`,`components/chip-set#basic-chip-set`],[`aria-label`,`Fruits`,3,`chips`],[`href`,`components/chip-set#selectable-chips`],[`aria-label`,`Teams`,`selectable`,``,3,`selectedChange`,`chips`,`selected`],[`href`,`components/chip-set#single-selection`],[`aria-label`,`Size`,`selectable`,``,`selectionMode`,`single`,3,`selectedChange`,`chips`,`selected`],[`href`,`components/chip-set#filter-chips`],[`aria-label`,`Departments`,`filter`,``,3,`selectedChange`,`chips`,`selected`],[`href`,`components/chip-set#removable-chips`],[`aria-label`,`Removable filters`,`removable`,``,3,`chipsChange`,`chips`]],template:function(p,i){p&1&&(cs(0,`c-row`),kC(1,`
  `),cs(2,`c-col`,0),kC(3,`
    `),Am(4,`app-docs-components`,1),kC(5,`
    `),cs(6,`c-card`,2),kC(7,`
      `),cs(8,`c-card-header`),kC(9,`
        `),cs(10,`strong`),kC(11,`Angular Chip Set`),hu(),kC(12,` `),cs(13,`small`),kC(14,`Basic chip set`),hu(),kC(15,`
      `),hu(),kC(16,`
      `),cs(17,`c-card-body`),kC(18,`
        `),cs(19,`p`,3),kC(20,`
          Group multiple chips inside `),cs(21,`code`),kC(22,`c-chip-set`),hu(),kC(23,` and pass them through the
          `),cs(24,`code`),kC(25,`chips`),hu(),kC(26,` input. Once the chips are selectable or removable, the set gives them a
          single tab stop with arrow-key navigation.
        `),hu(),kC(27,`
        `),cs(28,`app-docs-example`,4),kC(29,`
          `),Am(30,`c-chip-set`,5),kC(31,`
        `),hu(),kC(32,`
      `),hu(),kC(33,`
    `),hu(),kC(34,`

    `),cs(35,`c-card`,2),kC(36,`
      `),cs(37,`c-card-header`),kC(38,`
        `),cs(39,`strong`),kC(40,`Angular Chip Set`),hu(),kC(41,` `),cs(42,`small`),kC(43,`Selectable chips`),hu(),kC(44,`
      `),hu(),kC(45,`
      `),cs(46,`c-card-body`),kC(47,`
        `),cs(48,`p`,3),kC(49,`
          Set `),cs(50,`code`),kC(51,`selectable`),hu(),kC(52,` on `),cs(53,`code`),kC(54,`c-chip-set`),hu(),kC(55,` to make every chip in the set
          selectable. With the default `),cs(56,`code`),kC(57,`selectionMode`),hu(),kC(58,` of `),cs(59,`code`),kC(60,`"multiple"`),hu(),kC(61,`, any
          number of chips can be active at once \u2014 useful for filters.
        `),hu(),kC(62,`
        `),cs(63,`app-docs-example`,6),kC(64,`
          `),cs(65,`c-chip-set`,7),uy(`selectedChange`,function(l){return jC(i.selectedTeams,l)||(i.selectedTeams=l),l}),hu(),kC(66,`
        `),hu(),kC(67,`
        `),cs(68,`p`,3),kC(69,`
          Use `),cs(70,`code`),kC(71,`selectionMode="single"`),hu(),kC(72,` to allow only one selected chip at a time \u2014
          selecting a chip deselects its siblings. This is useful for choice chips.
        `),hu(),kC(73,`
        `),cs(74,`app-docs-example`,8),kC(75,`
          `),cs(76,`c-chip-set`,9),uy(`selectedChange`,function(l){return jC(i.selectedSize,l)||(i.selectedSize=l),l}),hu(),kC(77,`
        `),hu(),kC(78,`
      `),hu(),kC(79,`
    `),hu(),kC(80,`
  `),hu(),kC(81,`

  `),cs(82,`c-col`,0),kC(83,`
    `),cs(84,`c-card`,2),kC(85,`
      `),cs(86,`c-card-header`),kC(87,`
        `),cs(88,`strong`),kC(89,`Angular Chip Set`),hu(),kC(90,` `),cs(91,`small`),kC(92,`Filter chips`),hu(),kC(93,`
      `),hu(),kC(94,`
      `),cs(95,`c-card-body`),kC(96,`
        `),cs(97,`p`,3),kC(98,`
          Add `),cs(99,`code`),kC(100,`filter`),hu(),kC(101,` to turn the chips into filter chips. A check icon is shown on each
          selected chip and removed when it is deselected. `),cs(102,`code`),kC(103,`filter`),hu(),kC(104,` implies
          `),cs(105,`code`),kC(106,`selectable`),hu(),kC(107,`, so you don't need to set both.
        `),hu(),kC(108,`
        `),cs(109,`app-docs-example`,10),kC(110,`
          `),cs(111,`c-chip-set`,11),uy(`selectedChange`,function(l){return jC(i.selectedDepartments,l)||(i.selectedDepartments=l),l}),hu(),kC(112,`
        `),hu(),kC(113,`
      `),hu(),kC(114,`
    `),hu(),kC(115,`

    `),cs(116,`c-card`,2),kC(117,`
      `),cs(118,`c-card-header`),kC(119,`
        `),cs(120,`strong`),kC(121,`Angular Chip Set`),hu(),kC(122,` `),cs(123,`small`),kC(124,`Removable chips`),hu(),kC(125,`
      `),hu(),kC(126,`
      `),cs(127,`c-card-body`),kC(128,`
        `),cs(129,`p`,3),kC(130,`
          Set `),cs(131,`code`),kC(132,`removable`),hu(),kC(133,` to add a remove button to every chip. When a chip is removed,
          focus moves to a neighboring chip. Bind `),cs(134,`code`),kC(135,`[(chips)]`),hu(),kC(136,` to let the chip set remove
          chips from your list.
        `),hu(),kC(137,`
        `),cs(138,`app-docs-example`,12),kC(139,`
          `),cs(140,`c-chip-set`,13),uy(`chipsChange`,function(l){return jC(i.filters,l)||(i.filters=l),l}),hu(),kC(141,`
        `),hu(),kC(142,`
      `),hu(),kC(143,`
    `),hu(),kC(144,`
  `),hu(),kC(145,`
`),hu()),p&2&&(pw(30),xm(`chips`,i.fruits),pw(35),xm(`chips`,i.teams),ly(`selected`,i.selectedTeams),pw(11),xm(`chips`,i.sizes),ly(`selected`,i.selectedSize),pw(35),xm(`chips`,i.teams),ly(`selected`,i.selectedDepartments),pw(29),ly(`chips`,i.filters))},dependencies:[X2,T1,Io,i1,xo,$,c,H2],encapsulation:2})}};export{_ as AppChipSetComponent};