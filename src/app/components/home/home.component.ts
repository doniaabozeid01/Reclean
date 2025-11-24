import { Component, ElementRef, QueryList, ViewChildren } from '@angular/core';

@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.scss'],
})
export class HomeComponent {

services = [
  {
    img: "../../../assets/2.jpg",
    title: "عاملة فلبينية",
    desc: "خبرة عالية – التزام – احتراف في تنظيف وترتيب المنازل."
  },
  {
    img: "../../../assets/3.jpg",
    title: "عاملة أرجنتينية",
    desc: "دقة وتنظيم ممتاز – خبرة في العناية بالمنازل العائلية."
  },
  {
    img: "../../../assets/4.jpg",
    title: "عاملة مغربية",
    desc: "نشاط ومرونة عالية – تنظيف شامل بكفاءة."
  },
  {
    img: "../../../assets/5.jpg",
    title: "عاملة مصرية",
    desc: "خبرة قوية في التنظيف العميق والضيافة المنزلية."
  }
];


  
  @ViewChildren('serviceCard') serviceCards!: QueryList<ElementRef>;
  callNow() {
    window.open('tel:01019725688');
  }

  ngAfterViewInit() {
    const slider: any = document.getElementById('tSlider');

    let isDown = false;
    let startX = 0;
    let scrollLeft = 0;

    slider.addEventListener('mousedown', (e: any) => {
      isDown = true;
      slider.classList.add('active');
      startX = e.pageX - slider.offsetLeft;
      scrollLeft = slider.scrollLeft;
    });

    slider.addEventListener('mouseleave', () => {
      isDown = false;
    });

    slider.addEventListener('mouseup', () => {
      isDown = false;
    });

    slider.addEventListener('mousemove', (e: any) => {
      if (!isDown) return;
      e.preventDefault();
      const x = e.pageX - slider.offsetLeft;
      const walk = (x - startX) * 2; // السرعة
      slider.scrollLeft = scrollLeft - walk;
    });

    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('show');
            obs.unobserve(entry.target); // توقف المراقبة بعد الظهور
          }
        });
      },
      { threshold: 0.2 }
    );

    this.serviceCards.forEach((card) => observer.observe(card.nativeElement));
  }

}
