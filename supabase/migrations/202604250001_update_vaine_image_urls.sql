update public.service_categories as category
set image_url = image_map.image_url
from (
  values
    ('facial-services', '/images/vaine/vaine-facial-treatment-editorial.jpg'),
    ('spmu', '/images/vaine/vaine-facial-treatment-closeup.jpg'),
    ('soprano-diode', '/images/vaine/vaine-laser-treatment-room.jpg'),
    ('skin-rejuvenation', '/images/vaine/vaine-treatment-room-01.jpg'),
    ('ultraformer-hifu', '/images/vaine/vaine-treatment-room-02.jpg'),
    ('exilift', '/images/vaine/vaine-treatment-room-01.jpg'),
    ('rf-cavitation', '/images/vaine/vaine-before-after-natural-glow.jpg'),
    ('pico-bright-laser', '/images/vaine/vaine-serum-dropper.jpg'),
    ('other-services', '/images/vaine/vaine-treatment-room-02.jpg'),
    ('carbon-laser-facial-peel', '/images/vaine/vaine-cleanser-foam-portrait.jpg'),
    ('hand-and-foot-care', '/images/vaine/vaine-spa-relaxation-candles.jpg'),
    ('japan-nail-extension', '/images/vaine/vaine-body-cream-texture.jpg'),
    ('lash', '/images/vaine/vaine-before-after-natural-glow.jpg'),
    ('extensions', '/images/vaine/vaine-before-after-natural-glow.jpg'),
    ('brows', '/images/vaine/vaine-before-after-natural-glow.jpg'),
    ('waxing', '/images/vaine/vaine-body-cream-texture.jpg'),
    ('massage-and-wellness', '/images/vaine/vaine-spa-relaxation-candles.jpg'),
    ('hair-services', '/images/vaine/vaine-hair-salon-01.jpg'),
    ('regular-rebond', '/images/vaine/vaine-hair-salon-02.jpg'),
    ('loreal-xtenso-rebond', '/images/vaine/vaine-hair-salon-03.jpg'),
    ('freelance-services', '/images/vaine/vaine-hair-salon-04.jpg'),
    ('color-and-foils', '/images/vaine/vaine-hair-salon-03.jpg'),
    ('hair-treatments', '/images/vaine/vaine-hair-salon-02.jpg'),
    ('protein-straight-bond', '/images/vaine/vaine-hair-salon-01.jpg'),
    ('perming', '/images/vaine/vaine-hair-salon-04.jpg'),
    ('drip-services', '/images/vaine/vaine-iv-drip-lounge.jpg'),
    ('doctors-procedure', '/images/vaine/vaine-treatment-room-01.jpg')
) as image_map(slug, image_url)
where category.slug = image_map.slug;

update public.staff as staff_member
set avatar_url = avatar_map.avatar_url
from (
  values
    ('ava@vaine.local', '/images/vaine/vaine-facial-treatment-closeup.jpg'),
    ('mika@vaine.local', '/images/vaine/vaine-team-photo.jpg'),
    ('lyra@vaine.local', '/images/vaine/vaine-hair-salon-01.jpg'),
    ('drkath@vaine.local', '/images/vaine/vaine-doctor-kath.jpg')
) as avatar_map(email, avatar_url)
where lower(staff_member.email) = avatar_map.email;
