import { query } from "../lib/db";

async function seed() {
  console.log("Seeding database...");

  // Clear existing data
  await query(`
    TRUNCATE TABLE
      enquiries,
      post_tags,
      posts,
      tags,
      bio,
      artworks,
      exhibitions,
      series,
      media
    RESTART IDENTITY CASCADE
  `);

  // Media
  const mediaResult = await query(`
  INSERT INTO media (name) VALUES
    ('Etching'),
    ('Drawing')
  RETURNING id, name
`);

  const etching = mediaResult.rows[0];
  const drawing = mediaResult.rows[1];

  // Series
  const seriesResult = await query(`
    INSERT INTO series (name, slug, description) VALUES
      ('Etchings', 'etchings', 'Finished works.'),
      ('Studies',  'studies',  'Process work and studies.')
    RETURNING id, slug
  `);

  const etchings = seriesResult.rows[0];
  const studies = seriesResult.rows[1];

  // Artworks
  await query(
    `INSERT INTO artworks
      (title, slug, year, image_url, thumbnail_url, dimensions, description, medium_id, series_id)
      VALUES
      ('Heroines Tree', 'heroines-tree-0', 2026,
       NULL,
       NULL,
      '50 x 40 cm',
      'description optional',
      'Etching and drypoint on Canson Edition paper. Edition of 20. Available as individual prints or whole series in a set. Signed in pencil recto, titled and dated in pencil verso.',
      $1, $2),

      ('Rosemary Branches', 'rosemary-branches', 2023,
      'https://res.cloudinary.com/h2hospdg/image/upload/v1796506644/Rosemary_Branches_Maite_Cascon.jpg',
      'https://res.cloudinary.com/h2hospdg/image/upload/w_600,c_limit/v1796506644/Rosemary_Branches_Maite_Cascon.jpg',
      'Image size: 74.5 x 53.5 cm',
      'description optional',
      'Etching & Aquatint. No bleed. Edition of 10.',
      $1, $2),
      ('Coleus Insomnia', 'coleus-insomnia', 2023,
      'https://res.cloudinary.com/h2hospdg/image/upload/v1796506626/Coleus_Insomnia_Maite_Cascon.jpg',
      'https://res.cloudinary.com/h2hospdg/image/upload/w_600,c_limit/v1796506626/Coleus_Insomnia_Maite_Cascon.jpg',
      'Image size: 74.5 x 53.5 cm',
      'description optional',
      'Etching & Aquatint. No bleed. Edition of 10.',
      $1, $2),
      ('Sunken Shamrock', 'sunken-shamrock', 2024,
      'https://res.cloudinary.com/h2hospdg/image/upload/v1796506640/Maite_Cascon_Sunken_Shamrock_Etching_Aquatint_74.5_x_53.5_cm.jpg',
      'https://res.cloudinary.com/h2hospdg/image/upload/w_600,c_limit/v1796506640/Maite_Cascon_Sunken_Shamrock_Etching_Aquatint_74.5_x_53.5_cm.jpg',
      'Image size: 74.5 x 53.5 cm',
      'description optional',
      'Etching & Aquatint. No bleed. Edition of 10.',
      $1, $2),


      ('A Way of Flying', 'a-way-of-flying', 2024,
      'https://res.cloudinary.com/h2hospdg/image/upload/v1797108687/A_way_of_Flying..jpg',
      'https://res.cloudinary.com/h2hospdg/image/upload/w_600,c_limit/v1797108687/A_way_of_Flying..jpg',
      '39 x 29 cm',
      'description optional',
      'Etching with aquatint on paper. Edition of 20. Signed in pencil.',
      $1, $2),
      ('She Found Them', 'she-found-them', 2024,
      'https://res.cloudinary.com/h2hospdg/image/upload/v1797108677/She_found_Them.jpg',
      'https://res.cloudinary.com/h2hospdg/image/upload/w_600,c_limit/v1797108677/She_found_Them.jpg',
      '39 x 29 cm',
      'description optional',
      'Etching with aquatint on paper. Edition of 20. Signed in pencil.',
      $1, $2),
      ('Sleeping Under the Evergreen Oak', 'sleeping-under-the-evergreen-oak', 2024,
      'https://res.cloudinary.com/h2hospdg/image/upload/v1797108718/Sleeping_Under_the_Evergreen_Oak.jpg',
      'https://res.cloudinary.com/h2hospdg/image/upload/w_600,c_limit/v1797108718/Sleeping_Under_the_Evergreen_Oak.jpg',
      '39 x 29 cm',
      'description optional',
      'Etching with aquatint on paper. Edition of 20. Signed in pencil.',
      $1, $2),
      ('Strange Devotion (Devoción Extraña)', 'strange-devotion-devoción-extraña)', 2024,
      'https://res.cloudinary.com/h2hospdg/image/upload/v1797108697/Strange_Devotion.jpg',
      'https://res.cloudinary.com/h2hospdg/image/upload/w_600,c_limit/v1797108697/Strange_Devotion.jpg',
      '39 x 29 cm',
      'description optional',
      'Etching with aquatint on paper. Edition of 20. Signed in pencil.',
      $1, $2),
      ('The Shielders', 'the-shielders', 2024,
      'https://res.cloudinary.com/h2hospdg/image/upload/v1797108707/The_Shielders__Maite_Cascon_copia.jpg',
      'https://res.cloudinary.com/h2hospdg/image/upload/w_600,c_limit/v1797108707/The_Shielders__Maite_Cascon_copia.jpg',
      '39 x 29 cm',
      'description optional',
      'Etching with aquatint on paper. Edition of 20. Signed in pencil.',
      $1, $2),


       ('Rosa Mystica Series', 'rosa-mystica-0', 2021,
      'https://res.cloudinary.com/h2hospdg/image/upload/v1796506585/Rosa_Mystica_I__Maite_Cascon.jpg',
      'https://res.cloudinary.com/h2hospdg/image/upload/w_600,c_limit/v1796506585/Rosa_Mystica_I__Maite_Cascon.jpg',
      '50 x 40 cm',
      'description optional',
      'Etching and drypoint on Canson Edition paper. Edition of 20. Available as individual prints or whole series in a set. Signed in pencil recto, titled and dated in pencil verso.',
      $1, $2),
      ('Rosa Mystica I', 'rosa-mystica-1', 2021,
      'https://res.cloudinary.com/h2hospdg/image/upload/v1796506585/Rosa_Mystica_I__Maite_Cascon.jpg',
      'https://res.cloudinary.com/h2hospdg/image/upload/w_600,c_limit/v1796506585/Rosa_Mystica_I__Maite_Cascon.jpg',
      '50 x 40 cm',
      'description optional',
      'Etching and drypoint on Canson Edition paper. Edition of 20. Titled and dated in pencil verso. Trial proof in purple ink from the second state (with aquatint)',
      $1, $2),
      ('Rosa Mystica II', 'rosa-mystica-2', 2021,
      'https://res.cloudinary.com/h2hospdg/image/upload/v1796506579/Rosa_Mystica_II__Maite_Cascon.jpg',
      'https://res.cloudinary.com/h2hospdg/image/upload/w_600,c_limit/v1796506579/Rosa_Mystica_II__Maite_Cascon.jpg',
      '50 x 40 cm',
      'description optional',
      'Etching, drypoint and aquatint on paper. Signed in pencil recto. Titled and dated in pencil verso. Trial proof in purple ink from the second state (with aquatint)',
      $1, $2), 
      ('Rosa Mystica III', 'rosa-mystica-3', 2021,
      'https://res.cloudinary.com/h2hospdg/image/upload/v1796506590/Rosa_Mystica_III_Maite_Cascon.jpg',
      'https://res.cloudinary.com/h2hospdg/image/upload/w_600,c_limit/v1796506590/Rosa_Mystica_III_Maite_Cascon.jpg',
      '50 x 40 cm',
      'description optional',
      'Etching, drypoint and aquatint on paper. Signed in pencil recto. Titled and dated in pencil verso. Trial proof in purple ink from the second state (with aquatint)',
      $1, $2), 
      ('Rosa Mystica IV', 'rosa-mystica-4', 2021,
      'https://res.cloudinary.com/h2hospdg/image/upload/v1796506590/Rosa_Mystica_IV__Maite_Cascon.jpg',
      'https://res.cloudinary.com/h2hospdg/image/upload/w_600,c_limit/v1796506590/Rosa_Mystica_IV__Maite_Cascon.jpg',
      '50 x 40 cm',
      'description optional',
      'Etching, drypoint and aquatint on paper. Signed in pencil recto. Titled and dated in pencil verso. Trial proof in purple ink from the second state (with aquatint)',
      $1, $2), 

      ('Requiem Party', 'requiem-party', 2023,
       NULL,
       NULL,
      'Paper size: 53.5 x 40 cm',
      'description optional',
      'Etching with aquatint on paper. Signed and titled in pencil Numbered from the edition of 20', 
      $1, $2),
      ('There She Is', 'there-she-is', 2024,
       NULL,
       NULL,
      'Image and paper size: 48 x 73.5 cm',
      'description optional',
      'Monotype on paper. Signed in pencil. A unique work.',
      $1, $2),
      ('Strange Devotion', 'strange-devotion', 2024,
       NULL,
       NULL,
      'Paper size: 29 x 39 cm',
      'description optional',
      'Etching with aquatint on paper. Signed in pencil. Numbered from the edition of 20 Image.',
      $1, $2),


      ('Tricksters Tree', 'tricksters-tree-0', 2021,
      'https://res.cloudinary.com/h2hospdg/image/upload/v1796772828/Trickster_Tree_0.png',
      'https://res.cloudinary.com/h2hospdg/image/upload/w_600,c_limit/v1796772828/Trickster_Tree_0.png',
      Image size: 49 x 46 cm,
      'Etching, Aquatint & Drypoint on Canson Edition paper. No bleed. Edition of 20.',
      $1, $2),
      ('Tricksters Tree 1', 'tricksters-tree-i', 2021,
      'https://res.cloudinary.com/h2hospdg/image/upload/v1796506696/Tricksters_Tree_I__Maite_Cascon__Etching_Aquatint_Drypoint.jpg',
      'https://res.cloudinary.com/h2hospdg/image/upload/w_600,c_limit/v1796506696/Tricksters_Tree_I__Maite_Cascon__Etching_Aquatint_Drypoint.jpg',
      'Image size: 49 x 46 cm',
      'description optional',
      'Etching, Aquatint & Drypoint on Canson Edition paper. No bleed. Edition of 20.',
      $1, $2),
      ('Tricksters Tree 2', 'tricksters-tree-ii', 2021,
      'https://res.cloudinary.com/h2hospdg/image/upload/v1796506711/Tricksters_Tree_II__Maite_Cascon__Etching_Aquatint_Drypoint.jpg',
      'https://res.cloudinary.com/h2hospdg/image/upload/w_600,c_limit/v1796506711/Tricksters_Tree_II__Maite_Cascon__Etching_Aquatint_Drypoint.jpg',
      'Image size: 49 x 46 cm',
      'description optional',
      'Etching, Aquatint & Drypoint on Canson Edition paper. No bleed. Edition of 20.',
      $1, $2),
      ('Tricksters Tree 3', 'tricksters-tree-iii', 2021,
      'https://res.cloudinary.com/h2hospdg/image/upload/v1796506692/Tricksters_Tree_III__Maite_Cascon__Etching_Aquatint_Drypoint.jpg',
      'https://res.cloudinary.com/h2hospdg/image/upload/w_600,c_limit/v1796506692/Tricksters_Tree_III__Maite_Cascon__Etching_Aquatint_Drypoint.jpg',
      'Image size: 49 x 46 cm',
      'description optional',
      'Etching, Aquatint & Drypoint on Canson Edition paper. No bleed. Edition of 20.',
      $1, $2),
      ('Tricksters Tree 4', 'tricksters-tree-iv', 2021,
      'https://res.cloudinary.com/h2hospdg/image/upload/v1796506701/Tricksters_Tree_IV__Maite_Cascon__Etching_Aquatint_Drypoint.jpg',
      'https://res.cloudinary.com/h2hospdg/image/upload/w_600,c_limit/v1796506701/Tricksters_Tree_IV__Maite_Cascon__Etching_Aquatint_Drypoint.jpg',
      'Image size: 49 x 46 cm',
      'description optional',
      'Etching, Aquatint & Drypoint on Canson Edition paper. No bleed. Edition of 20.',
      $1, $2),

      ('Tricksters Tree 5', 'tricksters-tree-v', 2021,
      'https://res.cloudinary.com/h2hospdg/image/upload/v1796506706/Tricksters_Tree_V__Maite_Cascon__Etching_Aquatint_Drypoint.jpg',
      'https://res.cloudinary.com/h2hospdg/image/upload/w_600,c_limit/v1796506706/Tricksters_Tree_V__Maite_Cascon__Etching_Aquatint_Drypoint.jpg',
      'Image size: 49 x 46 cm',
      'description optional',
      'Etching, Aquatint & Drypoint on Canson Edition paper. No bleed. Edition of 20.',
      $1, $2),
      ('Tricksters Tree 6', 'tricksters-tree-vi', 2021,
      'https://res.cloudinary.com/h2hospdg/image/upload/v1796506711/Tricksters_Tree_VI__Maite_Cascon__Etching_Aquatint_Drypoint.jpg',
      'https://res.cloudinary.com/h2hospdg/image/upload/w_600,c_limit/v1796506711/Tricksters_Tree_VI__Maite_Cascon__Etching_Aquatint_Drypoint.jpg',
      'Image size: 49 x 46 cm',
      'description optional',
      'Etching, Aquatint & Drypoint on Canson Edition paper. No bleed. Edition of 20.',
      $1, $2),
      ('Tricksters Tree 7', 'tricksters-tree-vii', 2021,
      'https://res.cloudinary.com/h2hospdg/image/upload/v1796506722/Tricksters_Tree_VII__Maite_Cascon__Etching_Aquatint_Drypoint.jpg',
      'https://res.cloudinary.com/h2hospdg/image/upload/w_600,c_limit/v1796506722/Tricksters_Tree_VII__Maite_Cascon__Etching_Aquatint_Drypoint.jpg',
      'Image size: 49 x 46 cm',
      'description optional',
      'Etching, Aquatint & Drypoint on Canson Edition paper. No bleed. Edition of 20.',
      $1, $2),
      ('Tricksters Tree 8', 'tricksters-tree-viii', 2021,
      'https://res.cloudinary.com/h2hospdg/image/upload/v1796506719/Tricksters_Tree_VIII__Maite_Cascon__Etching_Aquatint_Drypoint.jpg',
      'https://res.cloudinary.com/h2hospdg/image/upload/w_600,c_limit/v1796506719/Tricksters_Tree_VIII__Maite_Cascon__Etching_Aquatint_Drypoint.jpg',
      'Image size: 49 x 46 cm',
      'description optional',
      'Etching, Aquatint & Drypoint on Canson Edition paper. No bleed. Edition of 20.',
      $1, $2),

      ('Tricksters Tree 9', 'tricksters-tree-ix', 2021,
      'https://res.cloudinary.com/h2hospdg/image/upload/v1796506696/Tricksters_Tree_IX__Maite_Cascon__Etching_Aquatint_Drypoint.jpg',
      'https://res.cloudinary.com/h2hospdg/image/upload/w_600,c_limit/v1796506696/Tricksters_Tree_IX__Maite_Cascon__Etching_Aquatint_Drypoint.jpg',
      'Image size: 49 x 46 cm',
      'description optional',
      'Etching, Aquatint & Drypoint on Canson Edition paper. No bleed. Edition of 20.',
      $1, $2),
      ('Tricksters Tree 10', 'tricksters-tree-x', 2021,
      'https://res.cloudinary.com/h2hospdg/image/upload/v1796506720/Tricksters_Tree_X__Maite_Cascon__Etching_Aquatint_Drypoint.jpg',
      'https://res.cloudinary.com/h2hospdg/image/upload/w_600,c_limit/v1796506720/Tricksters_Tree_X__Maite_Cascon__Etching_Aquatint_Drypoint.jpg',
      'Image size: 49 x 46 cm',
      'description optional',
      'Etching, Aquatint & Drypoint on Canson Edition paper. No bleed. Edition of 20.',
      $1, $2),
      ('Tricksters Tree 11', 'tricksters-tree-xi', 2021,
      'https://res.cloudinary.com/h2hospdg/image/upload/v1796506729/Tricksters_Tree_XI__Maite_Cascon__Etching_Aquatint_Drypoint.jpg',
      'https://res.cloudinary.com/h2hospdg/image/upload/w_600,c_limit/v1796506729/Tricksters_Tree_XI__Maite_Cascon__Etching_Aquatint_Drypoint.jpg',
      'Image size: 49 x 46 cm',
      'description optional',
      'Etching, Aquatint & Drypoint on Canson Edition paper. No bleed. Edition of 20.',
      $1, $2),
      ('Tricksters Tree 12', 'tricksters-tree-xii', 2021,
      'https://res.cloudinary.com/h2hospdg/image/upload/v1796506728/Tricksters_Tree_XII__Maite_Cascon__Etching_Aquatint_Drypoint.jpg',
      'https://res.cloudinary.com/h2hospdg/image/upload/w_600,c_limit/v1796506728/Tricksters_Tree_XII__Maite_Cascon__Etching_Aquatint_Drypoint.jpg',
      'Image size: 49 x 46 cm',
      'description optional',
      'Etching, Aquatint & Drypoint on Canson Edition paper. No bleed. Edition of 20.',
      $1, $2),


      ('Shadow Tree', 'shadow-tree-0', 2017,
       NULL,
       NULL,
      'Image size: 150 x 200 cm',
      'description optional',
      'Etching, Aquatint & Drypoint on Somerset paper. No bleed. Edition of 20.',
      $1, $2),
      ('Shadow Tree I', 'shadow-tree-i', 2017,
       NULL,
       NULL,
      'Image size: 50 x 40 cm',
      'description optional',
      'Etching, Aquatint & Drypoint on Somerset paper. No bleed. Edition of 20.',
      $1, $2),
      ('Shadow Tree II', 'shadow-tree-ii', 2017,
       NULL,
       NULL,
      'Image size: 50 x 40 cm',
      'description optional',
      'Etching, Aquatint & Drypoint on Somerset paper. No bleed. Edition of 20.',
      $1, $2),
      ('Shadow Tree III', 'shadow-tree-iii', 2017,
       NULL,
       NULL,
      'Image size: 50 x 40 cm',
      'description optional',
      'Etching, Aquatint & Drypoint on Somerset paper. No bleed. Edition of 20.',
      $1, $2),
      ('Shadow Tree IV', 'shadow-tree-iv', 2017,
       NULL,
       NULL,
      'Image size: 50 x 40 cm',
      'description optional',
      'Etching, Aquatint & Drypoint on Somerset paper. No bleed. Edition of 20.',
      $1, $2),
      ('Shadow Tree V', 'shadow-tree-v', 2017,
       NULL,
       NULL,
      'Image size: 50 x 40 cm',
      'description optional',
      'Etching, Aquatint & Drypoint on Somerset paper. No bleed. Edition of 20.',
      $1, $2),
      ('Shadow Tree VI', 'shadow-tree-vi', 2017,
       NULL,
       NULL,
      'Image size: 50 x 40 cm',
      'description optional',
      'Etching, Aquatint & Drypoint on Somerset paper. No bleed. Edition of 20.',
      $1, $2),
      ('Shadow Tree VII', 'shadow-tree-vii', 2017,
       NULL,
       NULL,
      'Image size: 50 x 40 cm',
      'description optional',
      'Etching, Aquatint & Drypoint on Somerset paper. No bleed. Edition of 20.',
      $1, $2),
      ('Shadow Tree VIII', 'shadow-tree-viii', 2017,
       NULL,
       NULL,
      'Image size: 50 x 40 cm',
      'description optional',
      'Etching, Aquatint & Drypoint on Somerset paper. No bleed. Edition of 20.',
      $1, $2),
      ('Shadow Tree IX', 'shadow-tree-ix', 2017,
       NULL,
       NULL,
      'Image size: 50 x 40 cm',
      'description optional',
      'Etching, Aquatint & Drypoint on Somerset paper. No bleed. Edition of 20.',
      $1, $2),
      ('Shadow Tree X', 'shadow-tree-x', 2017,
       NULL,
       NULL,
      'Image size: 50 x 40 cm',
      'description optional',
      'Etching, Aquatint & Drypoint on Somerset paper. No bleed. Edition of 20.',
      $1, $2),
      ('Shadow Tree XI', 'shadow-tree-xi', 2017,
       NULL,
       NULL,
      'Image size: 50 x 40 cm',
      'description optional',
      'Etching, Aquatint & Drypoint on Somerset paper. No bleed. Edition of 20.',
      $1, $2),
      ('Shadow Tree XII', 'shadow-tree-xii', 2017,
       NULL,
       NULL,
      'Image size: 50 x 40 cm',
      'description optional',
      'Etching, Aquatint & Drypoint on Somerset paper. No bleed. Edition of 20.',
      $1, $2),
      ('Shadow Tree XIII', 'shadow-tree-xiii', 2017,
       NULL,
       NULL,
      'Image size: 50 x 40 cm',
      'description optional',
      'Etching, Aquatint & Drypoint on Somerset paper. No bleed. Edition of 20.',
      $1, $2),
      ('Shadow Tree XIV', 'shadow-tree-xiv', 2017,
       NULL,
       NULL,
      'Image size: 50 x 40 cm',
      'description optional',
      'Etching, Aquatint & Drypoint on Somerset paper. No bleed. Edition of 20.',
      $1, $2),
      ('Shadow Tree XV', 'shadow-tree-xv', 2017,
       NULL,
       NULL,
      'Image size: 50 x 40 cm',
      'description optional',
      'Etching, Aquatint & Drypoint on Somerset paper. No bleed. Edition of 20.',
      $1, $2)

      `,
    [etching.id, etchings.id],
  );

  // Exhibitions
  await query(`
    INSERT INTO exhibitions
      (title, slug, exhibition_type, venue, city, country, description, start_date, end_date)
    VALUES
      ('Recent Works', 'recent-works-2024', 'SOLO',
       'Gallery Name', 'London', 'UK',
       'A selection of new etchings.',
       '2024-09-12', '2024-10-26'),
      ('Summer Exhibition', 'summer-exhibition-2023', 'GROUP',
       'Royal Academy of Arts', 'London', 'UK',
       NULL,
       '2023-06-13', '2023-08-20')
  `);

  // Bio
  await query(`
    INSERT INTO bio (section_type, heading, body, display_order) VALUES
      ('BIO', NULL,
       'Maite Cascón (b. 1991, Madrid) is an artist using metaphorical and figurative images within printmaking and drawing.
        In her process, she reconstructs reality by playing with it through sketches, creating impossible scenes happening simultaneously.
        Psychoanalysis and folk tales are important references. Having been raised in a catholic androcentric country, she explores these subjects looking for answers to conflicts of her close environment and therefore this way she analyzes inherited patterns.
        The topics of her practice are based on the body and death, and different social issues, such as gender, sexuality, violence, the disengagement from nature and the increase of human individualism.',
       1),
      ('CV', 'Education',
       'The Royal College of Art, MA Print, 2017
        University Complutense Madrid, Fine Arts BA (Hons), 2015
        Scholarship Cátedra Francisco de Goya  awarded by University Complutense and Caja Ávila, 2011',
       2),
      ('CV', 'Selected Exhibitions',
       'Woolwich Contemporary Print Fair, London, 2024
        Summer Show, Royal Academy, London, 2024
        Verbatim, London Original Print Fair, Somerset House, London, 2024
        Strange Devotion, Eames Fine Art Collectors'' Studio, London, 2024
        Verbatim, London Original Print Fair, Somerset House, London, 2023
        RAMAS / Francisco de Goya / Maite Cascón, Eames Fine Art Print Room, London, 2022
        The Contemporary Young Artist Award, The Biscuit Factory Foundation, Newcastle, 2020
        London Original Print Fair, Royal Academy with Royal Society of Painter-Printmakers, London, 2019
        RE Originals, Bankside Gallery, London, 2019
        Society of Women Artist Exhibition, Mall Galleries, London, 2019
        Woolwich Contemporary Print Fair, London, 2018
        RE Originals, Bankside Gallery, London, 2018
        Society of Women Artist Summer Exhibition, Mall Galleries, London, 2018
        London Original Print Fair, Royal Academy with Royal Society of Painter-Printmakers, London, 2018
        Mini Picture Show, Bankside Gallery, London, 2018
        Royal Society of Painter-Printmakers, Bankside Gallery, London, 2017
        Ingram Collection, The Cello Factory, London, 2017
        Original Print Exhibition, Bankside Gallery, London, 2017
        Society of Women Artist Summer Exhibition, Mall Galleries, London, 2017
        Royal College of Art Final Show, 2017
        Group Exhibition, Multiples, Kings Gate Workshop, London, 2016
        Group Exhibition, Out Put, CGP Gallery, London, 2016
        National Original Print Exhibition, Bankside Gallery, London, 2015
        Group Exhibition Dis Play, CGP Gallery, London, 2015
        Group Exhibition WIP Show, Royal College of Art, London, 2015
        Group Exhibition, Un día en la Casa de Velázquez, Casa de Velázquez Artist Residency, Madrid, 2014',
       3),
      ('CV', 'Awards',
       'Winner Ironbridge Fine Arts Award, 2023
        Winner Ushaw Residency and Acquisition Prize, 2021
        Shortlisted Boodle Hatfield Printmaking Prize, Woolwich Contemporary Print Fair, 2021
        Winner Woolwich Contemporary Print Fair Prize, 2020
        Shortlisted  The Contemporary Young Artist Award, The Biscuit Factory Foundation, 2020
        Selected to be a member of Society of Women Artist Mall Galleries, 2018
        Winner Eames Fine Art Award, Woolwich Contemporary Print Fair, 2018
        Winner Printmaking Today Prize, Royal Society of Painter-Printmakers, 2018
        Winner Thames Side Print Studio, Royal Society of Painter-Printmakers, 2018
        Winner The Gwen May RE Student Prize, Royal Society of Painter-Printmakers, 2017
        Shortlisted for the Young Contemporary Talent Purchase Prize, Ingram Collection, 2017
        Winner Young Artist in any medium Award, Society of Women Artist Exhibition, 2017
        Shortlisted for the Merlin Entertainment Prize, Royal College of Art Final Show, 2017',
       4),
       ('CV', 'Artist Residencies',
       'Ushaw Historic House, Chapels & Gardens Residency, 2022
        London Print Studio, 2018
        La Madriguera, Barcelona, 2020',
       5),
       ('CV', 'Collections',
       'Ushaw Historic House, Chapels & Gardens',
       6),
       ('CV', 'Publications',
       '2018: Artist Eye, Printmaking Today Magazine, Issue 107 Vol 27 no 3
        Autumn 2018',
       7)
  `);

  // Tags
  const tagsResult = await query(`
    INSERT INTO tags (name, slug) VALUES
      ('Press',  'press'),
      ('Studio', 'studio')
    RETURNING id, name
  `);

  const pressTag = tagsResult.rows[0];
  const studioTag = tagsResult.rows[1];

  // Posts
  const postsResult = await query(`
    INSERT INTO posts
      (title, slug, body, excerpt, type, status, published_at)
    VALUES
      ('On the print',
       'on-the-print',
       'TODO: Add post body.',
       'A reflection on etching as a medium.',
       'TEXT', 'PUBLISHED', '2024-03-15'),
      ('New works in progress',
       'new-works-in-progress',
       'TODO: Add post body.',
       'A look at what is currently in the studio.',
       'NEWS', 'PUBLISHED', '2024-06-01')
    RETURNING id
  `);

  const post1 = postsResult.rows[0];
  const post2 = postsResult.rows[1];

  await query(
    `INSERT INTO post_tags (post_id, tag_id) VALUES ($1, $2), ($3, $4)`,
    [post1.id, pressTag.id, post2.id, studioTag.id],
  );

  console.log("Done. Database seeded successfully.");
}

seed()
  .catch((err) => {
    console.error("Seeding failed:", err);
    process.exit(1);
  })
  .finally(() => {
    process.exit(0);
  });
