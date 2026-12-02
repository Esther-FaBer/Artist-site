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
      ('Rosa Mystica I', 'rosa-mystica-1', 2022?,
      'https://res.cloudinary.com/h2hospdg/image/upload/v1795820492/Rosa_1.jpg',
      'https://res.cloudinary.com/h2hospdg/image/upload/w_600,c_limit/v1795820492/Rosa_1.jpg',
      '400 × 460 mm',
      'Etching and drypoint on Canson Edition paper. Edition of 20. Available as individual prints or whole serie in a set. Signed in pencil recto, titled and dated in pencil verso.',
      $1, $2),
      ('Rosa Mystica II', 'rosa-mystica-2', 2022?,
      'https://res.cloudinary.com/h2hospdg/image/upload/v1795820496/Rosa_2.jpg',
      'https://res.cloudinary.com/h2hospdg/image/upload/w_600,c_limit/v1795820496/Rosa_2.jpg',
      '325 × 485 mm',
      'Etching, drypoint and aquatint on paper. Signed in pencil recto. Titled and dated in pencil verso. Trial proof in purple ink from the second state (with aquatint).',
      $1, $2), 
      ('Rosa Mystica III', 'rosa-mystica-3', 2022?,
      'https://res.cloudinary.com/h2hospdg/image/upload/v1795820500/Rosa_3.jpg',
      'https://res.cloudinary.com/h2hospdg/image/upload/w_600,c_limit/v1795820500/Rosa_3.jpg',
      '325 × 485 mm',
      'Etching, drypoint and aquatint on paper. Signed in pencil recto. Titled and dated in pencil verso. Trial proof in purple ink from the second state (with aquatint).',
      $1, $2), 
      ('Rosa Mystica IV', 'rosa-mystica-4', 2022?,
      'https://res.cloudinary.com/h2hospdg/image/upload/v1795820504/Rosa_4.jpg',
      'https://res.cloudinary.com/h2hospdg/image/upload/w_600,c_limit/v1795820504/Rosa_4.jpg',
      '325 × 485 mm',
      'Etching, drypoint and aquatint on paper. Signed in pencil recto. Titled and dated in pencil verso. Trial proof in purple ink from the second state (with aquatint).',
      $1, $2), 

      ('Requiem Party', 'requiem-party', 2023,
      'https://res.cloudinary.com/h2hospdg/image/upload/v1794864637/Requiem_Party_2023.png',
      'https://res.cloudinary.com/h2hospdg/image/upload/w_600,c_limit/v1794864637/Requiem_Party_2023.png',
      'Image size 495 x 360 mm', 
      'Paper size: 535 x 400 mm',
      'Etching with aquatint on paper. Signed and titled in pencil Numbered from the edition of 20', 
      $1, $2),
      ('There She Is', 'there-she-is', 2024,
      'https://res.cloudinary.com/h2hospdg/image/upload/v1794864642/There_She_Is_2024.png',
      'https://res.cloudinary.com/h2hospdg/image/upload/w_600,c_limit/v1794864642/There_She_Is_2024.png'
      'Image and paper size: 480 x 735 mm',
      'Monotype on paper. Signed in pencil. A unique work.'
      $1, $2),
      ('Strange Devotion (Devoción Extraña)', 2024,
      'https://res.cloudinary.com/h2hospdg/image/upload/v1794864639/Strange_Devotion_Devocio%CC%81n_Extran%CC%83a_2024.png',
      'https://res.cloudinary.com/h2hospdg/image/upload/w_600,c_limit/v1794864639/Strange_Devotion_Devocio%CC%81n_Extran%CC%83a_2024.png',
      'Image size: 160 x 245 mm',
      'Paper size: 290 x 390 mm',
      'Etching with aquatint on paper. Signed in pencil. Numbered from the edition of 20 Image.',
      $1, $2),

      ('Tricksters Tree', 'tricksters-tree-0', 2021,
      'https://res.cloudinary.com/h2hospdg/image/upload/v1796248067/Trickster_Tree.png',
      'https://res.cloudinary.com/h2hospdg/image/upload/w_600,c_limit/v1796248067/Trickster_Tree.png',
      'Etching, Aquatint & Drypoint on Canson Edition paper. No bleed. Edition of 20.',
      'Available as individual prints or whole serie in a set',
      $1, $2),
      ('Tricksters Tree 1', 'tricksters-tree-i', 2021,
      'https://res.cloudinary.com/h2hospdg/image/upload/v1796155830/Tricksters_Tree_9.jpg',
      'https://res.cloudinary.com/h2hospdg/image/upload/w_600,c_limit/v1796155830/Tricksters_Tree_9.jpg',
      'Image size: 490 x 460 mm',
      'Etching, Aquatint & Drypoint on Canson Edition paper. No bleed. Edition of 20.',
      'Available as individual prints or whole serie in a set',
      $1, $2),
      ('Tricksters Tree 2', 'tricksters-tree-ii', 2021,
      'https://res.cloudinary.com/h2hospdg/image/upload/v1796155834/Tricksters_Tree_10.jpg',
      'https://res.cloudinary.com/h2hospdg/image/upload/w_600,c_limit/v1796155834/Tricksters_Tree_10.jpg',
      'Image size: 490 x 460 mm',
      'Etching, Aquatint & Drypoint on Canson Edition paper. No bleed. Edition of 20.',
      'Available as individual prints or whole serie in a set',
      $1, $2),
      ('Tricksters Tree 3', 'tricksters-tree-iii', 2021,
      'https://res.cloudinary.com/h2hospdg/image/upload/v1796155831/Tricksters_Tree_11.jpg',
      'https://res.cloudinary.com/h2hospdg/image/upload/w_600,c_limit/v1796155831/Tricksters_Tree_11.jpg',
      'Image size: 490 x 460 mm',
      'Etching, Aquatint & Drypoint on Canson Edition paper. No bleed. Edition of 20.',
      'Available as individual prints or whole serie in a set',
      $1, $2),
      ('Tricksters Tree 4', 'tricksters-tree-iv', 2021,
      'https://res.cloudinary.com/h2hospdg/image/upload/v1796155827/Tricksters_Tree_12.jpg',
      'https://res.cloudinary.com/h2hospdg/image/upload/w_600,c_limit/v1796155827/Tricksters_Tree_12.jpg',
      'Image size: 490 x 460 mm',
      'Etching, Aquatint & Drypoint on Canson Edition paper. No bleed. Edition of 20.',
      'Available as individual prints or whole serie in a set',
      $1, $2),

      ('Tricksters Tree 5', 'tricksters-tree-v', 2021,
      'https://res.cloudinary.com/h2hospdg/image/upload/v1796155827/Tricksters_Tree_5.jpg',
      'https://res.cloudinary.com/h2hospdg/image/upload/w_600,c_limit/v1796155827/Tricksters_Tree_5.jpg',
      'Image size: 490 x 460 mm',
      'Etching, Aquatint & Drypoint on Canson Edition paper. No bleed. Edition of 20.',
      'Available as individual prints or whole serie in a set',
      $1, $2),
      ('Tricksters Tree 6', 'tricksters-tree-vi', 2021,
      'https://res.cloudinary.com/h2hospdg/image/upload/v1796155833/Tricksters_Tree_6.jpg',
      'https://res.cloudinary.com/h2hospdg/image/upload/w_600,c_limit/v1796155833/Tricksters_Tree_6.jpg',
      'Image size: 490 x 460 mm',
      'Etching, Aquatint & Drypoint on Canson Edition paper. No bleed. Edition of 20.',
      'Available as individual prints or whole serie in a set',
      $1, $2),
      ('Tricksters Tree 7', 'tricksters-tree-vii', 2021,
      'https://res.cloudinary.com/h2hospdg/image/upload/v1796155826/Tricksters_Tree_7.jpg',
      'https://res.cloudinary.com/h2hospdg/image/upload/w_600,c_limit/v1796155826/Tricksters_Tree_7.jpg',
      'Image size: 490 x 460 mm',
      'Etching, Aquatint & Drypoint on Canson Edition paper. No bleed. Edition of 20.',
      'Available as individual prints or whole serie in a set',
      $1, $2),
      ('Tricksters Tree 8', 'tricksters-tree-viii', 2021,
      'https://res.cloudinary.com/h2hospdg/image/upload/v1796155829/Tricksters_Tree_8.jpg',
      'https://res.cloudinary.com/h2hospdg/image/upload/w_600,c_limit/v1796155829/Tricksters_Tree_8.jpg',
      'Image size: 490 x 460 mm',
      'Etching, Aquatint & Drypoint on Canson Edition paper. No bleed. Edition of 20.',
      'Available as individual prints or whole serie in a set',
      $1, $2),

      ('Tricksters Tree 9', 'tricksters-tree-ix', 2021,
      'https://res.cloudinary.com/h2hospdg/image/upload/v1796155830/Tricksters_Tree_1.jpg',
      'https://res.cloudinary.com/h2hospdg/image/upload/w_600,c_limit/v1796155830/Tricksters_Tree_1.jpg',
      'Image size: 490 x 460 mm',
      'Etching, Aquatint & Drypoint on Canson Edition paper. No bleed. Edition of 20.',
      'Available as individual prints or whole serie in a set',
      $1, $2),
      ('Tricksters Tree 10', 'tricksters-tree-x', 2021,
      'https://res.cloudinary.com/h2hospdg/image/upload/v1796155832/Tricksters_Tree_2.jpg',
      'https://res.cloudinary.com/h2hospdg/image/upload/w_600,c_limit/v1796155832/Tricksters_Tree_2.jpg',
      'Image size: 490 x 460 mm',
      'Etching, Aquatint & Drypoint on Canson Edition paper. No bleed. Edition of 20.',
      'Available as individual prints or whole serie in a set',
      $1, $2),
      ('Tricksters Tree 11', 'tricksters-tree-ii', 2021,
      'https://res.cloudinary.com/h2hospdg/image/upload/v1796155828/Tricksters_Tree_3.jpg',
      'https://res.cloudinary.com/h2hospdg/image/w_600,c_limit/upload/v1796155828/Tricksters_Tree_3.jpg',
      'Image size: 490 x 460 mm',
      'Etching, Aquatint & Drypoint on Canson Edition paper. No bleed. Edition of 20.',
      'Available as individual prints or whole serie in a set',
      $1, $2),
      ('Tricksters Tree 12', 'tricksters-tree-xii', 2021,
      'https://res.cloudinary.com/h2hospdg/image/upload/v1796155825/Tricksters_Tree_4.jpg',
      'https://res.cloudinary.com/h2hospdg/image/upload/w_600,c_limit/v1796155825/Tricksters_Tree_4.jpg',
      'Image size: 490 x 460 mm',
      'Etching, Aquatint & Drypoint on Canson Edition paper. No bleed. Edition of 20.',
      'Available as individual prints or whole serie in a set',
      $1, $2),


      ('Shadow Tree', 'shadow-tree-0', 2017,
      'https://res.cloudinary.com/h2hospdg/image/upload/v1796248276/Shadow_tree.png',
      'https://res.cloudinary.com/h2hospdg/image/upload/w_600,c_limit/v1796248276/Shadow_tree.png',
      'Image size: 1500 x 2000 mm',
      'Etching, Aquatint & Drypoint on Somerset paper. No bleed. Edition of 20.',
      'Available as individual prints or whole serie in a set',
      $1, $2),
      ('Shadow Tree I', 'shadow-tree-i', 2017,
      'https://res.cloudinary.com/h2hospdg/image/upload/v1796155848/Shadow_tree_11.jpg',
      'https://res.cloudinary.com/h2hospdg/image/upload/w_600,c_limit/v1796155848/Shadow_tree_11.jpg',
      'Image size: 500 x 400 mm',
      'Etching, Aquatint & Drypoint on Somerset paper. No bleed. Edition of 20.',
      'Available as individual prints or whole serie in a set',
      $1, $2),
      ('Shadow Tree II', 'shadow-tree-ii', 2017,
      'https://res.cloudinary.com/h2hospdg/image/upload/v1796155847/Shadow_tree_12.jpg',
      'https://res.cloudinary.com/h2hospdg/image/upload/w_600,c_limit/v1796155847/Shadow_tree_12.jpg',
      'Image size: 500 x 400 mm',
      'Etching, Aquatint & Drypoint on Somerset paper. No bleed. Edition of 20.',
      'Available as individual prints or whole serie in a set',
      $1, $2),
      ('Shadow Tree III', 'shadow-tree-iii', 2017,
      'https://res.cloudinary.com/h2hospdg/image/upload/v1796155842/Shadow_tree_13.jpg',
      'https://res.cloudinary.com/h2hospdg/image/upload/w_600,c_limit/v1796155842/Shadow_tree_13.jpg',
      'Image size: 500 x 400 mm',
      'Etching, Aquatint & Drypoint on Somerset paper. No bleed. Edition of 20.',
      'Available as individual prints or whole serie in a set',
      $1, $2),
      ('Shadow Tree IV', 'shadow-tree-iv', 2017,
      'https://res.cloudinary.com/h2hospdg/image/upload/v1796155841/Shadow_tree_14.jpg',
      'https://res.cloudinary.com/h2hospdg/image/upload/w_600,c_limit/v1796155841/Shadow_tree_14.jpg',
      'Image size: 500 x 400 mm',
      'Etching, Aquatint & Drypoint on Somerset paper. No bleed. Edition of 20.',
      'Available as individual prints or whole serie in a set',
      $1, $2),
      ('Shadow Tree V', 'shadow-tree-v', 2017,
      'https://res.cloudinary.com/h2hospdg/image/upload/v1796155840/Shadow_tree_15.jpg',
      'https://res.cloudinary.com/h2hospdg/image/upload/w_600,c_limit/v1796155840/Shadow_tree_15.jpg',
      'Image size: 500 x 400 mm',
      'Etching, Aquatint & Drypoint on Somerset paper. No bleed. Edition of 20.',
      'Available as individual prints or whole serie in a set',
      $1, $2),
      ('Shadow Tree VI', 'shadow-tree-vi', 2017,
      'https://res.cloudinary.com/h2hospdg/image/upload/v1796155844/Shadow_tree_6.jpg',
      'https://res.cloudinary.com/h2hospdg/image/upload/w_600,c_limit/v1796155844/Shadow_tree_6.jpg',
      'Image size: 500 x 400 mm',
      'Etching, Aquatint & Drypoint on Somerset paper. No bleed. Edition of 20.',
      'Available as individual prints or whole serie in a set',
      $1, $2),
      ('Shadow Tree VII', 'shadow-tree-vii', 2017,
      'https://res.cloudinary.com/h2hospdg/image/upload/v1796155838/Shadow_tree_7.jpg',
      'https://res.cloudinary.com/h2hospdg/image/upload/w_600,c_limit/v1796155838/Shadow_tree_7.jpg',
      'Image size: 500 x 400 mm',
      'Etching, Aquatint & Drypoint on Somerset paper. No bleed. Edition of 20.',
      'Available as individual prints or whole serie in a set',
      $1, $2),
      ('Shadow Tree VIII', 'shadow-tree-viii', 2017,
      'https://res.cloudinary.com/h2hospdg/image/upload/v1796155843/Shadow_tree_8.jpg',
      'https://res.cloudinary.com/h2hospdg/image/upload/w_600,c_limit/v1796155843/Shadow_tree_8.jpg',
      'Image size: 500 x 400 mm',
      'Etching, Aquatint & Drypoint on Somerset paper. No bleed. Edition of 20.',
      'Available as individual prints or whole serie in a set',
      $1, $2),
      ('Shadow Tree IX', 'shadow-tree-ix', 2017,
      'https://res.cloudinary.com/h2hospdg/image/upload/v1796155846/Shadow_tree_9.jpg',
      'https://res.cloudinary.com/h2hospdg/image/upload/w_600,c_limit/v1796155846/Shadow_tree_9.jpg',
      'Image size: 500 x 400 mm',
      'Etching, Aquatint & Drypoint on Somerset paper. No bleed. Edition of 20.',
      'Available as individual prints or whole serie in a set',
      $1, $2),
      ('Shadow Tree X', 'shadow-tree-x', 2017,
      'https://res.cloudinary.com/h2hospdg/image/upload/v1796155838/Shadow_tree_10.jpg',
      'https://res.cloudinary.com/h2hospdg/image/upload/w_600,c_limit/v1796155838/Shadow_tree_10.jpg',
      'Image size: 500 x 400 mm',
      'Etching, Aquatint & Drypoint on Somerset paper. No bleed. Edition of 20.',
      'Available as individual prints or whole serie in a set',
      $1, $2),
      ('Shadow Tree XI', 'shadow-tree-xi', 2017,
      'https://res.cloudinary.com/h2hospdg/image/upload/v1796155839/Shadow_tree_1.jpg',
      'https://res.cloudinary.com/h2hospdg/image/upload/w_600,c_limit/v1796155839/Shadow_tree_1.jpg',
      'Image size: 500 x 400 mm',
      'Etching, Aquatint & Drypoint on Somerset paper. No bleed. Edition of 20.',
      'Available as individual prints or whole serie in a set',
      $1, $2),
      ('Shadow Tree XII', 'shadow-tree-xii', 2017,
      'https://res.cloudinary.com/h2hospdg/image/upload/v1796155846/Shadow_tree_2.jpg',
      'https://res.cloudinary.com/h2hospdg/image/upload/w_600,c_limit/v1796155846/Shadow_tree_2.jpg',
      'Image size: 500 x 400 mm',
      'Etching, Aquatint & Drypoint on Somerset paper. No bleed. Edition of 20.',
      'Available as individual prints or whole serie in a set',
      $1, $2),
      ('Shadow Tree XIII', 'shadow-tree-xiii', 2017,
      'https://res.cloudinary.com/h2hospdg/image/upload/v1796155845/Shadow_tree_3.jpg',
      'https://res.cloudinary.com/h2hospdg/image/upload/w_600,c_limit/v1796155845/Shadow_tree_3.jpg',
      'Image size: 500 x 400 mm',
      'Etching, Aquatint & Drypoint on Somerset paper. No bleed. Edition of 20.',
      'Available as individual prints or whole serie in a set',
      $1, $2),
      ('Shadow Tree XIV', 'shadow-tree-xiv', 2017,
      'https://res.cloudinary.com/h2hospdg/image/upload/v1796155842/Shadow_tree_4.jpg',
      'https://res.cloudinary.com/h2hospdg/image/upload/w_600,c_limit/v1796155842/Shadow_tree_4.jpg',
      'Image size: 500 x 400 mm',
      'Etching, Aquatint & Drypoint on Somerset paper. No bleed. Edition of 20.',
      'Available as individual prints or whole serie in a set',
      $1, $2),
      ('Shadow Tree XV', 'shadow-tree-xv', 2017,
      'https://res.cloudinary.com/h2hospdg/image/upload/v1796155839/Shadow_tree_5.jpg',
      'https://res.cloudinary.com/h2hospdg/image/upload/w_600,c_limit/v1796155839/Shadow_tree_5.jpg',
      'Image size: 500 x 400 mm',
      'Etching, Aquatint & Drypoint on Somerset paper. No bleed. Edition of 20.',
      'Available as individual prints or whole serie in a set',
      $1, $2),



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
