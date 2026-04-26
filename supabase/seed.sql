create or replace function public.slugify_seed(value text)
returns text
language sql
immutable
as $$
  select trim(
    both '-' from regexp_replace(
      replace(replace(replace(lower(value), 'é', 'e'), '’', ''), '&', 'and'),
      '[^a-z0-9]+',
      '-',
      'g'
    )
  );
$$;

insert into public.service_categories (
  slug,
  name,
  description,
  short_description,
  hero_title,
  hero_description,
  image_url,
  sort_order
)
values
  ('facial-services', 'Facial Services', 'Glow-boosting facial care for maintenance, hydration, and targeted skin support.', 'Glow-boosting facial care for maintenance, hydration, and targeted skin support.', 'Refined Facial Rituals', 'From quick skin refreshers to premium facial packages, this category supports glow, comfort, and visible freshness.', '/images/vaine/vaine-facial-treatment-editorial.jpg', 1),
  ('spmu', 'SPMU', 'Semi-permanent beauty services for brows, eyes, lips, and skin-enhancing treatments.', 'Semi-permanent beauty services for brows, eyes, lips, and skin-enhancing treatments.', 'Soft Definition, Long-Lasting Finish', 'SPMU services at Vaine are built around polished enhancement and tailored beauty plans for brows, lips, and eyes.', '/images/vaine/vaine-facial-treatment-closeup.jpg', 2),
  ('soprano-diode', 'Soprano Diode', 'Hair-reduction sessions for face and body zones with package pricing.', 'Hair-reduction sessions for face and body zones with package pricing.', 'Smooth Skin Planning', 'Choose from targeted diode laser sessions or value-driven packages across face and body treatment areas.', '/images/vaine/vaine-laser-treatment-room.jpg', 3),
  ('skin-rejuvenation', 'Skin Rejuvenation', 'Advanced skin renewal treatments for texture, tone, and clinical rejuvenation plans.', 'Advanced skin renewal treatments for texture, tone, and clinical rejuvenation plans.', 'Clinical Skin Renewal', 'For clients who want a more intensive skin plan, these treatments are structured around texture, tone, and rejuvenation goals.', '/images/vaine/vaine-treatment-room-01.jpg', 4),
  ('ultraformer-hifu', 'Ultraformer HIFU', 'Focused ultrasound services for face and body contour support.', 'Focused ultrasound services for face and body contour support.', 'Lift and Contour Support', 'Ultraformer HIFU services support face and body treatment plans where firmness and contour are the main goals.', '/images/vaine/vaine-treatment-room-02.jpg', 5),
  ('exilift', 'Exilift', 'Non-invasive contouring sessions with bundled pricing options.', 'Non-invasive contouring sessions with bundled pricing options.', 'Soft Sculpting Sessions', 'Exilift plans can be booked as standalone sessions or packages depending on the treatment area and goal.', '/images/vaine/vaine-treatment-room-01.jpg', 6),
  ('rf-cavitation', 'RF & Cavitation', 'Body and facial contour treatments with value package pricing.', 'Body and facial contour treatments with value package pricing.', 'Contour Packages', 'This category combines RF and cavitation services with simple package structures for repeat visits.', '/images/vaine/vaine-before-after-natural-glow.jpg', 7),
  ('pico-bright-laser', 'Pico Bright Laser', 'Laser brightening sessions for targeted face and body areas.', 'Laser brightening sessions for targeted face and body areas.', 'Targeted Brightening', 'Choose a single area or map out a repeat-session plan with bundled Pico Bright laser pricing.', '/images/vaine/vaine-serum-dropper.jpg', 8),
  ('other-services', 'Other Services', 'Small-procedure services priced from a starting rate.', 'Small-procedure services priced from a starting rate.', 'Consult-Based Small Procedures', 'These services begin at a base rate and are best confirmed after a quick consultation on the treatment area.', '/images/vaine/vaine-treatment-room-02.jpg', 9),
  ('carbon-laser-facial-peel', 'Carbon Laser Facial Peel', 'Carbon peel options across face and multiple body zones.', 'Carbon peel options across face and multiple body zones.', 'Polished Brightening Sessions', 'Face and body carbon peel services help structure a clear treatment plan with single-session and package pricing.', '/images/vaine/vaine-cleanser-foam-portrait.jpg', 10),
  ('hand-and-foot-care', 'Hand & Foot Care', 'Classic manicure, pedicure, spa, and paraffin essentials.', 'Classic manicure, pedicure, spa, and paraffin essentials.', 'Clean, Relaxing Nail Care', 'A simple category for regular hand and foot maintenance with spa add-ons that feel polished and accessible.', '/images/vaine/vaine-spa-relaxation-candles.jpg', 11),
  ('japan-nail-extension', 'Japan Nail Extension', 'Tiered extension packages plus nail add-ons.', 'Tiered extension packages plus nail add-ons.', 'Structured Nail Styling', 'Pick a nail extension tier, then build the appointment with removal, polish, or massage add-ons.', '/images/vaine/vaine-body-cream-texture.jpg', 12),
  ('lash', 'Lash', 'Simple lash-lift options for polished everyday definition.', 'Simple lash-lift options for polished everyday definition.', 'Lifted, Effortless Lashes', 'Choose a classic lash lift or add tint for more visible definition in a quick beauty service.', '/images/vaine/vaine-before-after-natural-glow.jpg', 13),
  ('extensions', 'Extensions', 'Classic, volume, and wispy lash extension styles.', 'Classic, volume, and wispy lash extension styles.', 'Customized Lash Styles', 'From soft daily wear to fuller styling, this category helps clients choose the right lash set for their look.', '/images/vaine/vaine-before-after-natural-glow.jpg', 14),
  ('brows', 'Brows', 'Brow shaping, threading, tinting, and lamination.', 'Brow shaping, threading, tinting, and lamination.', 'Refined Brow Detailing', 'Quick brow services can stand alone or pair well with lash and facial appointments for a complete beauty visit.', '/images/vaine/vaine-before-after-natural-glow.jpg', 15),
  ('waxing', 'Waxing', 'Gender-based waxing rates across face and body areas.', 'Gender-based waxing rates across face and body areas.', 'Face and Body Waxing', 'Pricing is designed to flex by treatment area and gender, with add-ons available for whitening support.', '/images/vaine/vaine-body-cream-texture.jpg', 16),
  ('massage-and-wellness', 'Massage & Wellness', 'Massage, body care, and wellness add-ons for relaxation and recovery.', 'Massage, body care, and wellness add-ons for relaxation and recovery.', 'Relaxation and Recovery', 'This category combines classic massage services with body care treatments and low-friction wellness add-ons.', '/images/vaine/vaine-spa-relaxation-candles.jpg', 17),
  ('hair-services', 'Hair Services', 'Essential salon services for cut, wash, styling, and finish work.', 'Essential salon services for cut, wash, styling, and finish work.', 'Everyday Hair Essentials', 'For quick salon visits and styling support, this category covers the practical essentials clients book most often.', '/images/vaine/vaine-hair-salon-01.jpg', 18),
  ('regular-rebond', 'Regular Rebond', 'Straightening packages with color, Brazilian, and Botox upgrade paths.', 'Straightening packages with color, Brazilian, and Botox upgrade paths.', 'Straightening Packages', 'This category makes it easy to choose a rebond option based on whether color and treatment upgrades are included.', '/images/vaine/vaine-hair-salon-02.jpg', 19),
  ('loreal-xtenso-rebond', 'L’Oréal Xtenso Rebond', 'Premium L’Oréal straightening packages with treatment add-ons.', 'Premium L’Oréal straightening packages with treatment add-ons.', 'Premium Straightening Care', 'For clients looking for a premium rebonding route, these packages combine Xtenso with other salon services.', '/images/vaine/vaine-hair-salon-03.jpg', 20),
  ('freelance-services', 'Freelance Services', 'On-demand beauty support for hair and makeup.', 'On-demand beauty support for hair and makeup.', 'Event Beauty Essentials', 'Simple, straightforward service pricing for clients who want professional hair and makeup support.', '/images/vaine/vaine-hair-salon-04.jpg', 21),
  ('color-and-foils', 'Color and Foils', 'Single-process, premium color, balayage, and highlight services.', 'Single-process, premium color, balayage, and highlight services.', 'Dimensional Color Plans', 'This category supports both straightforward color appointments and more advanced transformation work with range pricing.', '/images/vaine/vaine-hair-salon-03.jpg', 22),
  ('hair-treatments', 'Hair Treatments', 'Brazilian, Botox, scalp, and repair-focused salon treatments.', 'Brazilian, Botox, scalp, and repair-focused salon treatments.', 'Repair, Smooth, Restore', 'Use this category for treatment-led salon visits focused on shine, manageability, and deeper hair care.', '/images/vaine/vaine-hair-salon-02.jpg', 23),
  ('protein-straight-bond', 'Protein Straight Bond', 'Hair-length-based straightening prices with range support.', 'Hair-length-based straightening prices with range support.', 'Length-Based Straightening', 'Clients can choose a straight bond plan based on hair length, with transparent range pricing for longer hair.', '/images/vaine/vaine-hair-salon-01.jpg', 24),
  ('perming', 'Perming', 'Modern and traditional perm options for texture-focused styling.', 'Modern and traditional perm options for texture-focused styling.', 'Texture and Movement', 'A compact category for clients booking shape, bounce, and movement through contemporary or classic perming.', '/images/vaine/vaine-hair-salon-04.jpg', 25),
  ('drip-services', 'Drip Services', 'IV drips and IV push wellness services with single and package pricing.', 'IV drips and IV push wellness services with single and package pricing.', 'Beauty and Wellness Drips', 'Choose a single drip or build a wellness plan around 4+1 and 10+2 package structures for repeat visits.', '/images/vaine/vaine-iv-drip-lounge.jpg', 26),
  ('doctors-procedure', 'Doctor’s Procedure', 'Doctor-led promo treatments, premium plans, and consultation-required procedures.', 'Doctor-led promo treatments, premium plans, and consultation-required procedures.', 'Doctor-Led Aesthetic Plans', 'This category groups advanced procedures, promotional pricing, and premium treatment plans that benefit from a prior consultation.', '/images/vaine/vaine-treatment-room-01.jpg', 27)
on conflict (slug) do update set
  name = excluded.name,
  description = excluded.description,
  short_description = excluded.short_description,
  hero_title = excluded.hero_title,
  hero_description = excluded.hero_description,
  image_url = excluded.image_url,
  sort_order = excluded.sort_order,
  updated_at = timezone('utc', now());

with service_seed as (
  select *
  from jsonb_to_recordset($$
  [
    {"category_slug":"facial-services","name":"Glowing Facial","duration_minutes":45,"price":500,"featured":true},
    {"category_slug":"facial-services","name":"Korean Facial","duration_minutes":60,"price":1500,"featured":true},
    {"category_slug":"facial-services","name":"Vaine Luxe Gold","duration_minutes":60,"price":1500,"featured":true},
    {"category_slug":"facial-services","name":"Charcoal Facial","duration_minutes":60,"price":1500},
    {"category_slug":"facial-services","name":"Anti-Acne Facial","duration_minutes":60,"price":1500},
    {"category_slug":"facial-services","name":"Anti-Aging Facial","duration_minutes":60,"price":1500},
    {"category_slug":"facial-services","name":"Vaine’s Facial Peel","duration_minutes":50,"price":1100},
    {"category_slug":"facial-services","name":"Oxydome Facial","duration_minutes":75,"price":3000},
    {"category_slug":"facial-services","name":"Melasma Treatment","duration_minutes":70,"price":2500},

    {"category_slug":"spmu","name":"Microshading Ombre Brows","duration_minutes":120,"price":3500,"requires_consultation":true,"featured":true},
    {"category_slug":"spmu","name":"Winked Eyeliner","duration_minutes":120,"price":3500,"requires_consultation":true},
    {"category_slug":"spmu","name":"BB Glow Glass Skin Treatment","duration_minutes":75,"price":3000,"requires_consultation":true},
    {"category_slug":"spmu","name":"BB Blush","duration_minutes":75,"price":3000,"requires_consultation":true},
    {"category_slug":"spmu","name":"Lip Blush","duration_minutes":120,"price":3500,"requires_consultation":true},
    {"category_slug":"spmu","name":"BB Glow Glass Skin Treatment + BB Blush","duration_minutes":150,"price":5000,"is_package":true,"requires_consultation":true},
    {"category_slug":"spmu","name":"Lip Blush + Microshading Ombre Brows + Winked Eyeliner","duration_minutes":240,"price":6000,"is_package":true,"requires_consultation":true},
    {"category_slug":"spmu","name":"Microshading Ombre Brows + Winked Eyeliner","duration_minutes":180,"price":9000,"is_package":true,"requires_consultation":true},

    {"category_slug":"soprano-diode","name":"Upper Lip","duration_minutes":20,"price":1500},
    {"category_slug":"soprano-diode","name":"Beard","duration_minutes":25,"price":1500},
    {"category_slug":"soprano-diode","name":"Underarm","duration_minutes":30,"price":2000,"featured":true},
    {"category_slug":"soprano-diode","name":"Bikini","duration_minutes":35,"price":2500},
    {"category_slug":"soprano-diode","name":"Brazilian","duration_minutes":45,"price":3000},
    {"category_slug":"soprano-diode","name":"Full Arms","duration_minutes":50,"price":3500},
    {"category_slug":"soprano-diode","name":"Half Legs","duration_minutes":50,"price":3500},
    {"category_slug":"soprano-diode","name":"Full Legs","duration_minutes":70,"price":4500},

    {"category_slug":"skin-rejuvenation","name":"Microneedling","duration_minutes":75,"price":2500,"featured":true,"requires_consultation":true},
    {"category_slug":"skin-rejuvenation","name":"RF Microneedling PRP","duration_minutes":90,"price":4000,"requires_consultation":true},
    {"category_slug":"skin-rejuvenation","name":"Facial Treatment","duration_minutes":90,"price":5000,"requires_consultation":true},

    {"category_slug":"ultraformer-hifu","name":"Face","duration_minutes":75,"price":4000,"requires_consultation":true},
    {"category_slug":"ultraformer-hifu","name":"Arms","duration_minutes":90,"price":8000,"requires_consultation":true},
    {"category_slug":"ultraformer-hifu","name":"Tummy","duration_minutes":90,"price":10000,"requires_consultation":true},
    {"category_slug":"ultraformer-hifu","name":"Thighs","duration_minutes":90,"price":10000,"requires_consultation":true},

    {"category_slug":"exilift","name":"Face","duration_minutes":60,"price":2500},
    {"category_slug":"exilift","name":"Arms","duration_minutes":60,"price":3000},
    {"category_slug":"exilift","name":"Tummy","duration_minutes":60,"price":3000},
    {"category_slug":"exilift","name":"Thighs","duration_minutes":60,"price":3000},

    {"category_slug":"rf-cavitation","name":"Face","duration_minutes":45,"price":1500},
    {"category_slug":"rf-cavitation","name":"Arms","duration_minutes":50,"price":2000},
    {"category_slug":"rf-cavitation","name":"Tummy","duration_minutes":55,"price":2000},
    {"category_slug":"rf-cavitation","name":"Thighs","duration_minutes":55,"price":2000},

    {"category_slug":"pico-bright-laser","name":"Face","duration_minutes":45,"price":2500},
    {"category_slug":"pico-bright-laser","name":"Underarm","duration_minutes":30,"price":2500},
    {"category_slug":"pico-bright-laser","name":"Nape","duration_minutes":30,"price":2000},
    {"category_slug":"pico-bright-laser","name":"Elbow","duration_minutes":30,"price":2000},
    {"category_slug":"pico-bright-laser","name":"Knee","duration_minutes":30,"price":2500},
    {"category_slug":"pico-bright-laser","name":"Bikini Inner","duration_minutes":35,"price":2000},
    {"category_slug":"pico-bright-laser","name":"Thigh","duration_minutes":40,"price":2500},
    {"category_slug":"pico-bright-laser","name":"Butt","duration_minutes":45,"price":3000},

    {"category_slug":"other-services","name":"Warts Removal","duration_minutes":45,"min_price":1500,"price_label":"Starts at ₱1,500","is_starting_price":true,"requires_consultation":true},
    {"category_slug":"other-services","name":"Syringoma Removal","duration_minutes":45,"min_price":1500,"price_label":"Starts at ₱1,500","is_starting_price":true,"requires_consultation":true},
    {"category_slug":"other-services","name":"Skin Tags Removal","duration_minutes":45,"min_price":1500,"price_label":"Starts at ₱1,500","is_starting_price":true,"requires_consultation":true},
    {"category_slug":"other-services","name":"Tattoo Removal","duration_minutes":60,"min_price":1000,"price_label":"Starts at ₱1,000","is_starting_price":true,"requires_consultation":true},

    {"category_slug":"carbon-laser-facial-peel","name":"Face","duration_minutes":45,"price":1500},
    {"category_slug":"carbon-laser-facial-peel","name":"Underarm","duration_minutes":30,"price":1500},
    {"category_slug":"carbon-laser-facial-peel","name":"Nape","duration_minutes":30,"price":1500},
    {"category_slug":"carbon-laser-facial-peel","name":"Elbow","duration_minutes":30,"price":1300},
    {"category_slug":"carbon-laser-facial-peel","name":"Knee","duration_minutes":30,"price":1500},
    {"category_slug":"carbon-laser-facial-peel","name":"Bikini Inner","duration_minutes":35,"price":1800},
    {"category_slug":"carbon-laser-facial-peel","name":"Thigh","duration_minutes":40,"price":2000},
    {"category_slug":"carbon-laser-facial-peel","name":"Butt","duration_minutes":45,"price":2500},

    {"category_slug":"hand-and-foot-care","name":"Manicure","duration_minutes":30,"price":120},
    {"category_slug":"hand-and-foot-care","name":"Pedicure","duration_minutes":40,"price":150},
    {"category_slug":"hand-and-foot-care","name":"Hand Spa","duration_minutes":35,"price":300},
    {"category_slug":"hand-and-foot-care","name":"Foot Spa","duration_minutes":40,"price":350},
    {"category_slug":"hand-and-foot-care","name":"Hand Paraffin","duration_minutes":25,"price":300},
    {"category_slug":"hand-and-foot-care","name":"Foot Paraffin","duration_minutes":25,"price":350},

    {"category_slug":"japan-nail-extension","name":"Plain","duration_minutes":75,"price":800},
    {"category_slug":"japan-nail-extension","name":"Basic","duration_minutes":90,"price":900},
    {"category_slug":"japan-nail-extension","name":"Advance","duration_minutes":120,"price":1200},
    {"category_slug":"japan-nail-extension","name":"Foot Massage","duration_minutes":15,"price":150},
    {"category_slug":"japan-nail-extension","name":"Hand Massage","duration_minutes":15,"price":150},
    {"category_slug":"japan-nail-extension","name":"Orly Polish","duration_minutes":15,"price":150},
    {"category_slug":"japan-nail-extension","name":"Gel Polish","duration_minutes":20,"price":500},
    {"category_slug":"japan-nail-extension","name":"Gel Polish Removal","duration_minutes":20,"price":120},
    {"category_slug":"japan-nail-extension","name":"Nail Extension Removal","duration_minutes":25,"price":250},

    {"category_slug":"lash","name":"Lash Lift","duration_minutes":45,"price":350,"featured":true},
    {"category_slug":"lash","name":"Lash Lift w/ Tint","duration_minutes":50,"price":500,"featured":true},

    {"category_slug":"extensions","name":"Classic","duration_minutes":90,"price":800},
    {"category_slug":"extensions","name":"Volume","duration_minutes":120,"price":1500,"featured":true},
    {"category_slug":"extensions","name":"Wispy","duration_minutes":110,"price":1200},

    {"category_slug":"brows","name":"Brow Shaping","duration_minutes":20,"price":100},
    {"category_slug":"brows","name":"Brow Threading","duration_minutes":20,"price":200},
    {"category_slug":"brows","name":"Brow Tinting","duration_minutes":25,"price":200},
    {"category_slug":"brows","name":"Brow Lamination","duration_minutes":45,"price":550,"featured":true},

    {"category_slug":"waxing","name":"Upper Lip","duration_minutes":15,"gender_pricing":{"female":200,"male":300}},
    {"category_slug":"waxing","name":"Beard","duration_minutes":20,"gender_pricing":{"female":300,"male":400}},
    {"category_slug":"waxing","name":"Underarm","duration_minutes":20,"gender_pricing":{"female":300,"male":500}},
    {"category_slug":"waxing","name":"Half Arms","duration_minutes":25,"gender_pricing":{"female":400,"male":500}},
    {"category_slug":"waxing","name":"Half Legs","duration_minutes":30,"gender_pricing":{"female":500,"male":600}},
    {"category_slug":"waxing","name":"Full Legs","duration_minutes":40,"gender_pricing":{"female":700,"male":800}},
    {"category_slug":"waxing","name":"Bikini","duration_minutes":35,"gender_pricing":{"female":600,"male":700}},
    {"category_slug":"waxing","name":"Brazilian","duration_minutes":45,"gender_pricing":{"female":700,"male":800}},
    {"category_slug":"waxing","name":"Underarm Whitening","duration_minutes":15,"price":200},
    {"category_slug":"waxing","name":"Brazilian Whitening","duration_minutes":20,"price":200},

    {"category_slug":"massage-and-wellness","name":"Swedish Massage","duration_minutes":60,"price":350},
    {"category_slug":"massage-and-wellness","name":"Thai Massage","duration_minutes":60,"price":500},
    {"category_slug":"massage-and-wellness","name":"Hot Stone Massage","duration_minutes":75,"price":600},
    {"category_slug":"massage-and-wellness","name":"Ventosa","duration_minutes":45,"price":600},
    {"category_slug":"massage-and-wellness","name":"Foot Reflexology","duration_minutes":30,"price":200},
    {"category_slug":"massage-and-wellness","name":"Back Massage","duration_minutes":30,"price":200},
    {"category_slug":"massage-and-wellness","name":"Body Scrub","duration_minutes":60,"price":700},
    {"category_slug":"massage-and-wellness","name":"Body Bleaching","duration_minutes":60,"price":1000},
    {"category_slug":"massage-and-wellness","name":"Back Facial","duration_minutes":60,"price":1000},
    {"category_slug":"massage-and-wellness","name":"Vajacial","duration_minutes":45,"price":1000},
    {"category_slug":"massage-and-wellness","name":"Ear Candling","duration_minutes":20,"price":150},
    {"category_slug":"massage-and-wellness","name":"Hot Pack","duration_minutes":15,"price":200},
    {"category_slug":"massage-and-wellness","name":"Facial Relaxing Mask","duration_minutes":15,"price":200},

    {"category_slug":"hair-services","name":"Haircut","duration_minutes":45,"price":250},
    {"category_slug":"hair-services","name":"Shampoo","duration_minutes":25,"price":300},
    {"category_slug":"hair-services","name":"Blowdry","duration_minutes":30,"price":200},
    {"category_slug":"hair-services","name":"Iron","duration_minutes":30,"price":300},
    {"category_slug":"hair-services","name":"Curl","duration_minutes":35,"price":300},

    {"category_slug":"regular-rebond","name":"Regular Rebond","duration_minutes":180,"price":2000},
    {"category_slug":"regular-rebond","name":"w/ Color","duration_minutes":210,"price":3000},
    {"category_slug":"regular-rebond","name":"w/ Brazilian","duration_minutes":220,"price":3500},
    {"category_slug":"regular-rebond","name":"w/ Botox","duration_minutes":220,"price":4000},
    {"category_slug":"regular-rebond","name":"w/ Color + Brazilian","duration_minutes":240,"price":4500},
    {"category_slug":"regular-rebond","name":"w/ Color + Botox","duration_minutes":240,"price":5000},

    {"category_slug":"loreal-xtenso-rebond","name":"L’Oréal Xtenso Rebond","duration_minutes":180,"price":4000,"featured":true},
    {"category_slug":"loreal-xtenso-rebond","name":"w/ Color","duration_minutes":210,"price":5000},
    {"category_slug":"loreal-xtenso-rebond","name":"w/ Brazilian","duration_minutes":220,"price":5500},
    {"category_slug":"loreal-xtenso-rebond","name":"w/ Botox","duration_minutes":220,"price":6000},
    {"category_slug":"loreal-xtenso-rebond","name":"w/ Color + Brazilian","duration_minutes":240,"price":6500},
    {"category_slug":"loreal-xtenso-rebond","name":"w/ Color + Botox","duration_minutes":240,"price":7000},

    {"category_slug":"freelance-services","name":"Hair and Makeup","duration_minutes":120,"price":1500,"featured":true},

    {"category_slug":"color-and-foils","name":"Color","duration_minutes":120,"price":1000},
    {"category_slug":"color-and-foils","name":"L’Oréal","duration_minutes":120,"price":1500},
    {"category_slug":"color-and-foils","name":"Matrix","duration_minutes":120,"price":2000},
    {"category_slug":"color-and-foils","name":"INOA","duration_minutes":120,"price":2500},
    {"category_slug":"color-and-foils","name":"Balayage","duration_minutes":240,"min_price":4000,"max_price":5000,"price_label":"₱4,000 - ₱5,000","featured":true},
    {"category_slug":"color-and-foils","name":"Full Bleach Vivids","duration_minutes":300,"min_price":5000,"max_price":7000,"price_label":"₱5,000 - ₱7,000","featured":true},
    {"category_slug":"color-and-foils","name":"Foilayage","duration_minutes":240,"price":3500},
    {"category_slug":"color-and-foils","name":"Peek-a-Boo","duration_minutes":180,"price":4000},
    {"category_slug":"color-and-foils","name":"Traditional Highlights","duration_minutes":180,"price":3000},

    {"category_slug":"hair-treatments","name":"Brazilian Blowout","duration_minutes":120,"price":1500},
    {"category_slug":"hair-treatments","name":"Botox","duration_minutes":120,"price":2000},
    {"category_slug":"hair-treatments","name":"Reborn","duration_minutes":90,"price":1000},
    {"category_slug":"hair-treatments","name":"Hairspa","duration_minutes":90,"price":1000},
    {"category_slug":"hair-treatments","name":"Japanese Scalp Treatment","duration_minutes":90,"price":3000,"featured":true},

    {"category_slug":"protein-straight-bond","name":"Short","duration_minutes":180,"min_price":3000,"max_price":4000,"price_label":"₱3,000 - ₱4,000"},
    {"category_slug":"protein-straight-bond","name":"Medium","duration_minutes":210,"min_price":4500,"max_price":5500,"price_label":"₱4,500 - ₱5,500"},
    {"category_slug":"protein-straight-bond","name":"Long","duration_minutes":240,"min_price":6000,"max_price":7000,"price_label":"₱6,000 - ₱7,000"},
    {"category_slug":"protein-straight-bond","name":"Extra Long","duration_minutes":270,"min_price":8000,"price_label":"Starts at ₱8,000","is_starting_price":true},

    {"category_slug":"perming","name":"Korean Airperm","duration_minutes":210,"price":4000},
    {"category_slug":"perming","name":"Traditional Perm","duration_minutes":180,"price":3000},

    {"category_slug":"drip-services","name":"Hayami Drip","duration_minutes":60,"price":1500,"featured":true},
    {"category_slug":"drip-services","name":"Korean Beauty Drip","duration_minutes":60,"price":1000},
    {"category_slug":"drip-services","name":"Glutanex w/ Premium Snow White","duration_minutes":60,"price":1900},
    {"category_slug":"drip-services","name":"Cinderella Drip","duration_minutes":60,"price":1500},
    {"category_slug":"drip-services","name":"Fountain of Youth","duration_minutes":60,"price":1100},
    {"category_slug":"drip-services","name":"Signature Drip","duration_minutes":60,"price":1200},
    {"category_slug":"drip-services","name":"Korean Slimming Drip","duration_minutes":60,"price":1200},
    {"category_slug":"drip-services","name":"Korean Premium IV Push","duration_minutes":40,"price":899},
    {"category_slug":"drip-services","name":"Gluta Glow IV Push","duration_minutes":35,"price":599},

    {"category_slug":"doctors-procedure","name":"Skin Rejuve + Exosomes","duration_minutes":90,"regular_price":15000,"promo_price":8000,"is_promo":true,"requires_consultation":true,"featured":true},
    {"category_slug":"doctors-procedure","name":"Hiko Threads + Alartox","duration_minutes":90,"regular_price":25000,"promo_price":15000,"is_promo":true,"requires_consultation":true},
    {"category_slug":"doctors-procedure","name":"Sweatox + Diode","duration_minutes":90,"regular_price":22000,"promo_price":10000,"is_promo":true,"requires_consultation":true},
    {"category_slug":"doctors-procedure","name":"PRP","duration_minutes":75,"regular_price":10000,"promo_price":5000,"is_promo":true,"requires_consultation":true},
    {"category_slug":"doctors-procedure","name":"PRP + Exosomes","duration_minutes":90,"regular_price":20000,"promo_price":8000,"is_promo":true,"requires_consultation":true},
    {"category_slug":"doctors-procedure","name":"Lip Fillers","duration_minutes":60,"regular_price":15000,"promo_price":10000,"is_promo":true,"requires_consultation":true},
    {"category_slug":"doctors-procedure","name":"Chin Fillers","duration_minutes":60,"regular_price":10000,"promo_price":8000,"is_promo":true,"requires_consultation":true},
    {"category_slug":"doctors-procedure","name":"Traptox","duration_minutes":60,"regular_price":20000,"promo_price":15000,"is_promo":true,"requires_consultation":true},
    {"category_slug":"doctors-procedure","name":"Rejuran","duration_minutes":75,"regular_price":30000,"promo_price":15000,"is_promo":true,"requires_consultation":true},
    {"category_slug":"doctors-procedure","name":"Full Face Botox","duration_minutes":60,"regular_price":30000,"promo_price":15000,"is_promo":true,"requires_consultation":true},
    {"category_slug":"doctors-procedure","name":"Spider Veins","duration_minutes":45,"regular_price":2500,"promo_price":2000,"is_promo":true,"requires_consultation":true},
    {"category_slug":"doctors-procedure","name":"Jaxtox + HIFU","duration_minutes":90,"regular_price":25000,"promo_price":15000,"is_promo":true,"requires_consultation":true},
    {"category_slug":"doctors-procedure","name":"Barbie Arms + Mesolipo","duration_minutes":90,"regular_price":25000,"promo_price":15000,"is_promo":true,"requires_consultation":true},
    {"category_slug":"doctors-procedure","name":"Barbie Legs + Mesolipo","duration_minutes":90,"regular_price":30000,"promo_price":15000,"is_promo":true,"requires_consultation":true},
    {"category_slug":"doctors-procedure","name":"Vaine Slim 3-Month Plan with FREE RF & Emsculpt Every Shot","duration_minutes":90,"regular_price":200000,"promo_price":100000,"is_promo":true,"is_package":true,"requires_consultation":true,"featured":true},
    {"category_slug":"doctors-procedure","name":"Vaine Slim 1 Shot","duration_minutes":60,"promo_price":10000,"is_promo":true,"requires_consultation":true},
    {"category_slug":"doctors-procedure","name":"Skinpen Package 3+3","duration_minutes":75,"regular_price":60000,"promo_price":30000,"is_promo":true,"is_package":true,"requires_consultation":true},
    {"category_slug":"doctors-procedure","name":"Skinpen 1 Session","duration_minutes":75,"promo_price":10000,"is_promo":true,"requires_consultation":true},
    {"category_slug":"doctors-procedure","name":"Bi-Dens 3 Sessions","duration_minutes":75,"regular_price":105000,"promo_price":75000,"is_promo":true,"is_package":true,"requires_consultation":true},
    {"category_slug":"doctors-procedure","name":"Bi-Dens 1 Session","duration_minutes":75,"promo_price":35000,"is_promo":true,"requires_consultation":true},
    {"category_slug":"doctors-procedure","name":"Restructurer 1 Session","duration_minutes":60,"regular_price":15000,"promo_price":10000,"is_promo":true,"requires_consultation":true},
    {"category_slug":"doctors-procedure","name":"Restructurer Add-on w/ Skinpen","duration_minutes":20,"promo_price":2000,"is_promo":true,"requires_consultation":true},
    {"category_slug":"doctors-procedure","name":"Exo-Skin 3 Sessions","duration_minutes":75,"regular_price":105000,"promo_price":75000,"is_promo":true,"is_package":true,"requires_consultation":true},
    {"category_slug":"doctors-procedure","name":"Exo-Skin Add-on w/ Skinpen","duration_minutes":20,"promo_price":2000,"is_promo":true,"requires_consultation":true},
    {"category_slug":"doctors-procedure","name":"Exo-Skin + PRP","duration_minutes":75,"regular_price":15000,"promo_price":12000,"is_promo":true,"requires_consultation":true},
    {"category_slug":"doctors-procedure","name":"Face Nade + Firming","duration_minutes":75,"regular_price":20000,"promo_price":15000,"is_promo":true,"requires_consultation":true},
    {"category_slug":"doctors-procedure","name":"Face Nade","duration_minutes":60,"promo_price":10000,"is_promo":true,"requires_consultation":true},
    {"category_slug":"doctors-procedure","name":"Firming","duration_minutes":60,"promo_price":10000,"is_promo":true,"requires_consultation":true},
    {"category_slug":"doctors-procedure","name":"ME Line Prep + ID","duration_minutes":75,"regular_price":16000,"promo_price":10000,"is_promo":true,"requires_consultation":true},
    {"category_slug":"doctors-procedure","name":"Prep","duration_minutes":45,"promo_price":8000,"is_promo":true,"requires_consultation":true},
    {"category_slug":"doctors-procedure","name":"ID","duration_minutes":45,"promo_price":8000,"is_promo":true,"requires_consultation":true},
    {"category_slug":"doctors-procedure","name":"DNA PEPT-HA","duration_minutes":45,"regular_price":8000,"promo_price":5000,"is_promo":true,"requires_consultation":true}
  ]
  $$::jsonb) as x(
    category_slug text,
    name text,
    duration_minutes integer,
    price numeric,
    min_price numeric,
    max_price numeric,
    regular_price numeric,
    promo_price numeric,
    price_label text,
    gender_pricing jsonb,
    is_package boolean,
    is_promo boolean,
    is_starting_price boolean,
    requires_consultation boolean,
    featured boolean
  )
)
insert into public.services (
  category_slug,
  slug,
  name,
  description,
  price,
  min_price,
  max_price,
  regular_price,
  promo_price,
  price_label,
  gender_pricing,
  duration_minutes,
  is_package,
  is_promo,
  is_starting_price,
  is_active,
  requires_consultation,
  featured
)
select
  category_slug,
  category_slug || '-' || public.slugify_seed(name),
  name,
  concat(name, ' service at Vaine Aesthetics & Beauty Lounge.'),
  price,
  min_price,
  max_price,
  regular_price,
  promo_price,
  price_label,
  coalesce(gender_pricing, '{}'::jsonb),
  coalesce(duration_minutes, 60),
  coalesce(is_package, false),
  coalesce(is_promo, false),
  coalesce(is_starting_price, false),
  true,
  coalesce(requires_consultation, false),
  coalesce(featured, false)
from service_seed
on conflict (slug) do update set
  category_slug = excluded.category_slug,
  name = excluded.name,
  description = excluded.description,
  price = excluded.price,
  min_price = excluded.min_price,
  max_price = excluded.max_price,
  regular_price = excluded.regular_price,
  promo_price = excluded.promo_price,
  price_label = excluded.price_label,
  gender_pricing = excluded.gender_pricing,
  duration_minutes = excluded.duration_minutes,
  is_package = excluded.is_package,
  is_promo = excluded.is_promo,
  is_starting_price = excluded.is_starting_price,
  requires_consultation = excluded.requires_consultation,
  featured = excluded.featured,
  updated_at = timezone('utc', now());

with package_seed as (
  select *
  from jsonb_to_recordset($$
  [
    {"category_slug":"facial-services","service_name":"Korean Facial","package_type":"4+1","package_price":6000,"sessions_paid":4,"sessions_bonus":1},
    {"category_slug":"facial-services","service_name":"Vaine Luxe Gold","package_type":"4+1","package_price":6000,"sessions_paid":4,"sessions_bonus":1},
    {"category_slug":"facial-services","service_name":"Charcoal Facial","package_type":"4+1","package_price":6000,"sessions_paid":4,"sessions_bonus":1},
    {"category_slug":"facial-services","service_name":"Anti-Acne Facial","package_type":"4+1","package_price":6000,"sessions_paid":4,"sessions_bonus":1},
    {"category_slug":"facial-services","service_name":"Anti-Aging Facial","package_type":"4+1","package_price":6000,"sessions_paid":4,"sessions_bonus":1},
    {"category_slug":"facial-services","service_name":"Vaine’s Facial Peel","package_type":"4+1","package_price":4400,"sessions_paid":4,"sessions_bonus":1},
    {"category_slug":"facial-services","service_name":"Oxydome Facial","package_type":"4+1","package_price":12000,"sessions_paid":4,"sessions_bonus":1},
    {"category_slug":"facial-services","service_name":"Melasma Treatment","package_type":"4+1","package_price":10000,"sessions_paid":4,"sessions_bonus":1},

    {"category_slug":"soprano-diode","service_name":"Upper Lip","package_type":"4+1","package_price":6000,"sessions_paid":4,"sessions_bonus":1},
    {"category_slug":"soprano-diode","service_name":"Beard","package_type":"4+1","package_price":6000,"sessions_paid":4,"sessions_bonus":1},
    {"category_slug":"soprano-diode","service_name":"Underarm","package_type":"4+1","package_price":8000,"sessions_paid":4,"sessions_bonus":1},
    {"category_slug":"soprano-diode","service_name":"Bikini","package_type":"4+1","package_price":10000,"sessions_paid":4,"sessions_bonus":1},
    {"category_slug":"soprano-diode","service_name":"Brazilian","package_type":"4+1","package_price":12000,"sessions_paid":4,"sessions_bonus":1},
    {"category_slug":"soprano-diode","service_name":"Full Arms","package_type":"4+1","package_price":14000,"sessions_paid":4,"sessions_bonus":1},
    {"category_slug":"soprano-diode","service_name":"Half Legs","package_type":"4+1","package_price":14000,"sessions_paid":4,"sessions_bonus":1},
    {"category_slug":"soprano-diode","service_name":"Full Legs","package_type":"4+1","package_price":18000,"sessions_paid":4,"sessions_bonus":1},

    {"category_slug":"skin-rejuvenation","service_name":"Microneedling","package_type":"4+1","package_price":10000,"sessions_paid":4,"sessions_bonus":1},
    {"category_slug":"skin-rejuvenation","service_name":"RF Microneedling PRP","package_type":"4+1","package_price":16000,"sessions_paid":4,"sessions_bonus":1},
    {"category_slug":"skin-rejuvenation","service_name":"Facial Treatment","package_type":"4+1","package_price":20000,"sessions_paid":4,"sessions_bonus":1},

    {"category_slug":"exilift","service_name":"Face","package_type":"3+1","package_price":10000,"sessions_paid":3,"sessions_bonus":1},
    {"category_slug":"exilift","service_name":"Arms","package_type":"3+1","package_price":12000,"sessions_paid":3,"sessions_bonus":1},
    {"category_slug":"exilift","service_name":"Tummy","package_type":"3+1","package_price":12000,"sessions_paid":3,"sessions_bonus":1},
    {"category_slug":"exilift","service_name":"Thighs","package_type":"3+1","package_price":12000,"sessions_paid":3,"sessions_bonus":1},

    {"category_slug":"rf-cavitation","service_name":"Face","package_type":"3+1","package_price":4500,"sessions_paid":3,"sessions_bonus":1},
    {"category_slug":"rf-cavitation","service_name":"Arms","package_type":"3+1","package_price":6000,"sessions_paid":3,"sessions_bonus":1},
    {"category_slug":"rf-cavitation","service_name":"Tummy","package_type":"3+1","package_price":6000,"sessions_paid":3,"sessions_bonus":1},
    {"category_slug":"rf-cavitation","service_name":"Thighs","package_type":"3+1","package_price":6000,"sessions_paid":3,"sessions_bonus":1},

    {"category_slug":"pico-bright-laser","service_name":"Face","package_type":"4+1","package_price":10000,"sessions_paid":4,"sessions_bonus":1},
    {"category_slug":"pico-bright-laser","service_name":"Underarm","package_type":"4+1","package_price":10000,"sessions_paid":4,"sessions_bonus":1},
    {"category_slug":"pico-bright-laser","service_name":"Nape","package_type":"4+1","package_price":8000,"sessions_paid":4,"sessions_bonus":1},
    {"category_slug":"pico-bright-laser","service_name":"Elbow","package_type":"4+1","package_price":8000,"sessions_paid":4,"sessions_bonus":1},
    {"category_slug":"pico-bright-laser","service_name":"Knee","package_type":"4+1","package_price":10000,"sessions_paid":4,"sessions_bonus":1},
    {"category_slug":"pico-bright-laser","service_name":"Bikini Inner","package_type":"4+1","package_price":8000,"sessions_paid":4,"sessions_bonus":1},
    {"category_slug":"pico-bright-laser","service_name":"Thigh","package_type":"4+1","package_price":10000,"sessions_paid":4,"sessions_bonus":1},
    {"category_slug":"pico-bright-laser","service_name":"Butt","package_type":"4+1","package_price":12000,"sessions_paid":4,"sessions_bonus":1},

    {"category_slug":"carbon-laser-facial-peel","service_name":"Face","package_type":"4+1","package_price":6000,"sessions_paid":4,"sessions_bonus":1},
    {"category_slug":"carbon-laser-facial-peel","service_name":"Underarm","package_type":"4+1","package_price":6000,"sessions_paid":4,"sessions_bonus":1},
    {"category_slug":"carbon-laser-facial-peel","service_name":"Nape","package_type":"4+1","package_price":6000,"sessions_paid":4,"sessions_bonus":1},
    {"category_slug":"carbon-laser-facial-peel","service_name":"Elbow","package_type":"4+1","package_price":5200,"sessions_paid":4,"sessions_bonus":1},
    {"category_slug":"carbon-laser-facial-peel","service_name":"Knee","package_type":"4+1","package_price":6000,"sessions_paid":4,"sessions_bonus":1},
    {"category_slug":"carbon-laser-facial-peel","service_name":"Bikini Inner","package_type":"4+1","package_price":7200,"sessions_paid":4,"sessions_bonus":1},
    {"category_slug":"carbon-laser-facial-peel","service_name":"Thigh","package_type":"4+1","package_price":8000,"sessions_paid":4,"sessions_bonus":1},
    {"category_slug":"carbon-laser-facial-peel","service_name":"Butt","package_type":"4+1","package_price":10000,"sessions_paid":4,"sessions_bonus":1},

    {"category_slug":"drip-services","service_name":"Hayami Drip","package_type":"4+1","package_price":6000,"sessions_paid":4,"sessions_bonus":1},
    {"category_slug":"drip-services","service_name":"Hayami Drip","package_type":"10+2","package_price":15000,"sessions_paid":10,"sessions_bonus":2},
    {"category_slug":"drip-services","service_name":"Korean Beauty Drip","package_type":"4+1","package_price":4000,"sessions_paid":4,"sessions_bonus":1},
    {"category_slug":"drip-services","service_name":"Korean Beauty Drip","package_type":"10+2","package_price":10000,"sessions_paid":10,"sessions_bonus":2},
    {"category_slug":"drip-services","service_name":"Glutanex w/ Premium Snow White","package_type":"4+1","package_price":7600,"sessions_paid":4,"sessions_bonus":1},
    {"category_slug":"drip-services","service_name":"Glutanex w/ Premium Snow White","package_type":"10+2","package_price":19000,"sessions_paid":10,"sessions_bonus":2},
    {"category_slug":"drip-services","service_name":"Cinderella Drip","package_type":"4+1","package_price":6000,"sessions_paid":4,"sessions_bonus":1},
    {"category_slug":"drip-services","service_name":"Cinderella Drip","package_type":"10+2","package_price":15000,"sessions_paid":10,"sessions_bonus":2},
    {"category_slug":"drip-services","service_name":"Fountain of Youth","package_type":"4+1","package_price":4400,"sessions_paid":4,"sessions_bonus":1},
    {"category_slug":"drip-services","service_name":"Fountain of Youth","package_type":"10+2","package_price":11000,"sessions_paid":10,"sessions_bonus":2},
    {"category_slug":"drip-services","service_name":"Signature Drip","package_type":"4+1","package_price":4800,"sessions_paid":4,"sessions_bonus":1},
    {"category_slug":"drip-services","service_name":"Signature Drip","package_type":"10+2","package_price":12000,"sessions_paid":10,"sessions_bonus":2},
    {"category_slug":"drip-services","service_name":"Korean Slimming Drip","package_type":"4+1","package_price":4800,"sessions_paid":4,"sessions_bonus":1},
    {"category_slug":"drip-services","service_name":"Korean Slimming Drip","package_type":"10+2","package_price":12000,"sessions_paid":10,"sessions_bonus":2},
    {"category_slug":"drip-services","service_name":"Korean Premium IV Push","package_type":"4+1","package_price":3600,"sessions_paid":4,"sessions_bonus":1},
    {"category_slug":"drip-services","service_name":"Korean Premium IV Push","package_type":"10+2","package_price":8990,"sessions_paid":10,"sessions_bonus":2},
    {"category_slug":"drip-services","service_name":"Gluta Glow IV Push","package_type":"4+1","package_price":2400,"sessions_paid":4,"sessions_bonus":1},
    {"category_slug":"drip-services","service_name":"Gluta Glow IV Push","package_type":"10+2","package_price":5990,"sessions_paid":10,"sessions_bonus":2}
  ]
  $$::jsonb) as x(
    category_slug text,
    service_name text,
    package_type text,
    package_price numeric,
    sessions_paid integer,
    sessions_bonus integer
  )
)
insert into public.service_packages (
  service_id,
  name,
  package_type,
  package_price,
  sessions_paid,
  sessions_bonus
)
select
  services.id,
  package_seed.package_type || ' Package',
  package_seed.package_type,
  package_seed.package_price,
  package_seed.sessions_paid,
  package_seed.sessions_bonus
from package_seed
join public.services
  on services.category_slug = package_seed.category_slug
 and services.name = package_seed.service_name
on conflict (service_id, package_type) do update set
  package_price = excluded.package_price,
  sessions_paid = excluded.sessions_paid,
  sessions_bonus = excluded.sessions_bonus,
  updated_at = timezone('utc', now());

insert into public.staff (
  full_name,
  title,
  email,
  phone,
  bio,
  avatar_url,
  color,
  specialties
)
values
  ('Ava Dela Cruz', 'Senior Aesthetic Therapist', 'ava@vaine.local', '09170000001', 'Handles premium facials, diode packages, and skin rejuvenation plans.', '/images/vaine/vaine-facial-treatment-closeup.jpg', 'from-amber-200 to-rose-200', array['Facial Services','Skin Rejuvenation','Soprano Diode']),
  ('Mika Santos', 'Beauty Specialist', 'mika@vaine.local', '09170000002', 'Focuses on lashes, brows, hand and foot care, and beauty finishing services.', '/images/vaine/vaine-team-photo.jpg', 'from-pink-200 to-orange-100', array['Lash','Extensions','Brows','Hand & Foot Care','Japan Nail Extension']),
  ('Lyra Mendez', 'Hair & Wellness Specialist', 'lyra@vaine.local', '09170000003', 'Supports hair color, rebond, treatments, massage, and wellness sessions.', '/images/vaine/vaine-hair-salon-01.jpg', 'from-stone-200 to-amber-100', array['Hair Services','Regular Rebond','L’Oréal Xtenso Rebond','Color and Foils','Massage & Wellness']),
  ('Dr. Kath', 'Aesthetic Physician', 'drkath@vaine.local', '09170000004', 'Leads consultations and advanced doctor’s procedures, injectables, and treatment planning.', '/images/vaine/vaine-doctor-kath.jpg', 'from-emerald-100 to-amber-100', array['Doctor’s Procedure','Drip Services','Ultraformer HIFU'])
on conflict ((lower(email))) do update set
  full_name = excluded.full_name,
  title = excluded.title,
  phone = excluded.phone,
  bio = excluded.bio,
  avatar_url = excluded.avatar_url,
  color = excluded.color,
  specialties = excluded.specialties,
  updated_at = timezone('utc', now());

insert into public.inventory_items (
  sku,
  name,
  category,
  description,
  unit,
  supplier_name,
  quantity_in_stock,
  reorder_level,
  cost_price,
  selling_price,
  is_active,
  last_restocked_at
)
values
  ('VAINE-RET-001', 'Vaine Daily Glow Sunscreen', 'Retail', 'Retail SPF product for post-treatment protection and daily skin maintenance.', 'bottle', 'Glow Clinical Supply', 18, 6, 280, 450, true, timezone('utc', now())),
  ('VAINE-LASH-002', 'Lash Aftercare Foam', 'Retail', 'Recommended aftercare product for lash extension clients.', 'bottle', 'Beauty Essentials PH', 5, 6, 180, 320, true, timezone('utc', now())),
  ('VAINE-IV-003', 'Premium IV Line Set', 'Clinic Consumable', 'Consumable used during drip service administration.', 'set', 'MedCore', 32, 10, 95, 150, true, timezone('utc', now())),
  ('VAINE-BROW-004', 'Brow Growth Serum', 'Retail', 'Retail brow serum sold after brow lamination and shaping services.', 'tube', 'Beauty Essentials PH', 0, 4, 250, 399, true, timezone('utc', now()))
on conflict (sku) do update set
  name = excluded.name,
  category = excluded.category,
  description = excluded.description,
  unit = excluded.unit,
  supplier_name = excluded.supplier_name,
  quantity_in_stock = excluded.quantity_in_stock,
  reorder_level = excluded.reorder_level,
  cost_price = excluded.cost_price,
  selling_price = excluded.selling_price,
  is_active = excluded.is_active,
  last_restocked_at = excluded.last_restocked_at,
  updated_at = timezone('utc', now());
