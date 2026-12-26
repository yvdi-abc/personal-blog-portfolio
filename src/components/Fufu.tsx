import s from "./Ferry.module.css";

// Drawn in the reference's 960-unit coordinate system. Keep the face aligned
// with the existing glasses, headphones and collectible hats.
export function CatHead({sleepy=false,topHat=true,mood=0}:{sleepy?:boolean;topHat?:boolean;mood?:number}){
  return <g transform="translate(48 -19) scale(.143)" strokeWidth="14" strokeLinejoin="round" strokeLinecap="round" stroke="#1f315a" fill="#fbfdff">
    <g className={s.head}>
      {mood===1&&<path d="M128 306L141 342L180 356L142 370L124 409L110 371L70 356L110 343Z" fill="#ffe08d" stroke="#946534"/>}
      <path d="M215 430Q201 298 233 211L390 240Q573 161 740 367L853 407L811 484Q964 583 876 611Q980 686 866 697Q899 774 804 777Q860 698 819 620Q826 680 730 695Q666 733 742 752Q681 795 662 721Q561 699 615 792L304 772L249 711Q85 682 139 585Z"/>
      <path className={s.ears} fill="#f5baca" stroke="#80abe4" d="M223 372L239 246L294 346ZM753 429L829 429L795 519Z"/>
      <path stroke="none" fill="#accbf0" d="M180 601Q204 660 300 623L372 706Q290 689 271 739Q151 711 180 601M502 709Q608 654 657 550Q693 662 601 684Q720 685 732 599Q758 722 588 709L569 755Z"/>
      <path d="M267 454Q203 639 329 683Q512 766 580 625Q647 457 440 398Z" fill="#fff5f3"/>
      <path stroke="none" fill="#ffd7cd" d="M261 584Q352 565 330 647L303 663Q269 643 261 584M566 593Q488 567 498 650L528 675Q569 651 566 593"/>
      {sleepy?<path d="M291 561Q315 591 350 568M483 580Q512 610 542 582" fill="none"/>:
        <g className={s.eyes} strokeWidth="16">
          <ellipse cx="324" cy="546" rx="29" ry="47" fill="#398ed5" stroke="none"/>
          {mood===1?<path d="M551 543L484 568L548 585" fill="none" stroke="#45378a"/>:<g>
          <ellipse cx="513" cy="568" rx="31" ry="47" fill="#594bac" stroke="none"/>
          <path d="M530 555L547 534" stroke="#594bac"/></g>}
          {mood===3&&<g stroke="white" strokeWidth="19"><path d="M313 523h4M503 547h4"/></g>}
          <path d="M306 540L298 516M323 520L319 497" stroke="#398ed5"/>
        </g>}
      {mood===1?<path d="M370 612Q404 626 452 610Q413 705 370 612" stroke="#9e504d" fill="#ff9b92"/>:
       mood===2?<g stroke="#c67164" strokeWidth="10" fill="#ffd4ca">
         <path d="M310 601Q236 655 327 672M527 608Q599 650 504 680"/>
         <path d="M388 627L408 618L431 630" fill="none"/>
       </g>:mood===3?<ellipse cx="406" cy="632" rx="17" ry="22" fill="#ffa994" stroke="#904945"/>:
       <path d="M386 621Q397 615 409 625L433 621L444 608M433 621L430 647" stroke="#ad554d" fill="none" strokeWidth="11"/>}
      <path d="M208 427Q243 270 406 235Q585 188 718 398Q864 560 790 667L765 686Q798 590 700 573Q790 715 675 723Q739 687 650 565Q642 657 532 641Q593 629 580 552Q484 543 413 436Q427 535 466 574Q365 534 357 403Q278 534 192 532L212 505Q153 515 133 458Q186 484 208 427Z"/>
      <path d="M179 514Q268 490 325 354Q292 478 179 514M426 338Q535 455 665 451Q545 513 426 338M586 553Q675 637 538 643Q611 610 586 553" fill="#b6d8fb" stroke="none"/>
      <path d="M334 325Q387 265 417 301Q386 291 334 325M466 307Q490 274 537 337Z" fill="#2c4378" strokeWidth="8"/>
      <path d="M355 287C99 5 532 44 482 183L447 211C509 57 195 82 355 287Z"/>
      <path d="M425 116Q539 195 441 212Q478 172 425 116" fill="#88b9ec" strokeWidth="8"/>
      {topHat&&<g>
        <path d="M458 190Q520 242 554 198L636 119L676 145L747 188L813 293L822 331L705 410L635 386Z" fill="#1d356c" stroke="#101c38"/>
        <path fill="#6173c5" stroke="white" strokeWidth="9" d="M535 227L565 196L721 331L684 373Z"/>
        <path fill="#efc8bb" d="M608 170L641 120L686 99L658 154ZM683 250L719 189L775 167L756 227ZM763 332L802 290L853 274L827 316Z"/>
        {[[686,99],[775,167],[853,274]].map(([x,y])=><circle key={x} cx={x} cy={y} r="17" fill="#f6d0bc"/>)}
        <path d="M714 394Q591 354 689 289Q732 250 725 376Q868 330 772 458L731 481L705 421L670 461L638 405Z" fill="#687cc5"/>
        <path d="M647 411L692 398M714 381L666 318M745 389L793 382M732 421L757 457" stroke="white" strokeWidth="11"/>
        <ellipse cx="720" cy="391" rx="21" ry="30" fill="#6bcaf6" transform="rotate(36 720 391)"/>
      </g>}
    </g>
  </g>
}

export function Supper(){
  return <g transform="translate(48 -19) scale(.143)" strokeWidth="14" strokeLinejoin="round" strokeLinecap="round" stroke="#243968" fill="#fbfdff">
    <path className={s.sway} d="M523 927Q661 957 706 824Q805 682 806 834Q719 993 555 953Z" fill="#c8e4ff"/>
    <path d="M302 713L509 705Q594 731 613 924Q565 974 476 943Q301 982 304 907Q166 841 205 752L249 726L305 771Z"/>
    <path fill="#334882" d="M363 736L496 718L546 858L470 882L420 863L380 895L332 875L367 825L321 813Z"/>
    <path d="M533 900Q442 880 422 798Q567 721 581 794" fill="#e0eeff"/>
    <ellipse cx="432" cy="776" rx="124" ry="31"/>
    <g stroke="#824631" strokeWidth="11">
      <path d="M331 761Q370 681 470 720Q521 713 535 779Q344 809 331 761" fill="#fcd39b"/>
      <path d="M349 786Q362 737 397 765T453 756T508 780M408 786L396 750M481 764L499 737" fill="none"/>
      <path d="M354 741Q371 696 428 711Q502 690 519 740L466 746Q458 791 425 745Z" fill="#c45442"/>
      <path fill="#7bb254" d="M433 710Q380 650 435 691Q504 660 466 711Z"/>
    </g>
    <g className={s.fork}>
      <path d="M232 761L168 632L205 612L269 741Z" fill="#9ec7ed"/>
      <path d="M161 642Q187 586 237 589L240 622Q219 610 176 661Z" fill="#ffda94" stroke="#824631"/>
      <path d="M202 812Q173 741 243 721Q298 727 268 810" fill="#e0eeff"/>
    </g>
  </g>
}
