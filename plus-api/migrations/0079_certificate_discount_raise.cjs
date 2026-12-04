// Certificate discounts were raised (founder, 2026-12-04): pathways of about
// 20 to 50 steps mint 15 percent, longer ones 20, and the free evidence
// pathway 30 (were 10, 10 and 20). A certificate's discount is a WRITTEN
// grant, so the new figures only reach certificates issued from now on. This
// gives every holder of a live certificate the difference, as one more box
// credit.
//
// A separate row, never an update of the old grant: an old grant may already
// be partly spent, and under the previous model a 20 percent one was written
// as two instalments. One certificate per (reader, pathway) gets it once. A
// certificate issued with no discount at all (no grant) gets nothing.
//
// The API reads pathways.json live, so a certificate issued after the new
// file was published and before this ran already minted the new figure. Its
// grant row is at the target and it is skipped; every older grant row is
// below it (a 20 percent one written as two instalments reads 10).
exports.shorthands = undefined;
exports.up = (pgm) => {
  pgm.sql(`
    insert into discount_grants (user_id, percent, kind, label_fa)
    select distinct on (c.user_id, c.pathway_id) c.user_id, v.diff, 'certificate', v.label
      from certificates c
      join (values
      ('occlusion', 10, 20, 'افزایش تخفیف گواهی «اکلوژن: از تحلیل تا بازسازی و اختلالات»'),
      ('implant-surgical', 10, 20, 'افزایش تخفیف گواهی «ایمپلنت: بیومکانیک، بیولوژی و بقای بلندمدت»'),
      ('digital', 5, 15, 'افزایش تخفیف گواهی «دندانپزشکی دیجیتال: اسکن، CAD/CAM و ورک‌فلو»'),
      ('ai-dentistry', 5, 15, 'افزایش تخفیف گواهی «هوش مصنوعی و پرامپت‌نویسی بالینی برای دندانپزشک»'),
      ('failure-troubleshooting', 5, 15, 'افزایش تخفیف گواهی «عیب‌یابی بالینی و مدیریت شکست در درمان‌های ترمیمی و پروتزی»'),
      ('evidence-literacy', 10, 30, 'افزایش تخفیف گواهی «ارزیابی شواهد و استدلال بالینی»'),
      ('operative-cariology', 5, 15, 'افزایش تخفیف گواهی «کاریولوژی و ترمیم مستقیم»'),
      ('post-and-core', 10, 20, 'افزایش تخفیف گواهی «پست و کور و بازسازی دندان اندوشده»'),
      ('implant-prosthetic', 10, 20, 'افزایش تخفیف گواهی «ایمپلنت پروتزی: اجزا، اسکن دیجیتال و طراحی رستوریشن»'),
      ('fixed-pros', 10, 20, 'افزایش تخفیف گواهی «پروتز ثابت: تراش، قالب، سمان و روکش»'),
      ('esthetic', 10, 20, 'افزایش تخفیف گواهی «زیبایی و طراحی لبخند»'),
      ('treatment-planning', 10, 20, 'افزایش تخفیف گواهی «طرح درمان و تصمیم‌گیری بالینی»'),
      ('removable-pros', 5, 15, 'افزایش تخفیف گواهی «پروتز متحرک و اوردنچر»'),
      ('ceramics', 10, 20, 'افزایش تخفیف گواهی «سرامیک دندانی: از انتخاب ماده تا سمان»'),
      ('biomimetic', 10, 20, 'افزایش تخفیف گواهی «دندانپزشکی بیومیمتیک و ترمیم ادهزیو»')
      ) as v(pathway_id, diff, target, label) on v.pathway_id = c.pathway_id
      join discount_grants g on g.id = c.discount_grant_id
     where c.revoked_at is null and g.percent < v.target
     order by c.user_id, c.pathway_id, c.issued_at
  `);
};
exports.down = () => {};
