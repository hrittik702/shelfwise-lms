-- Category Data
SELECT * from book_details;
INSERT INTO category (category_name)
VALUES ('Programming'),
    ('Data Structures'),
    ('Algorithms'),
    ('Operating Systems'),
    ('Computer Networks'),
    ('Database Systems'),
    ('Software Engineering'),
    ('Code Quality'),
    ('Web Development');
-- Books Data 
INSERT INTO books (
        isbn,
        title,
        author,
        publisher,
        pub_year,
        category_id,
        total_copies,
        available_copies
    )
VALUES (
        '9780131103627',
        'The C Programming Language',
        'Brian W. Kernighan',
        'Prentice Hall',
        1988,
        1,
        5,
        5
    ),
    (
        '9780131101630',
        'Data Structures and Algorithm Analysis in C++',
        'Mark Allen Weiss',
        'Pearson',
        2014,
        1,
        4,
        4
    ),
    (
        '9780262033848',
        'Introduction to Algorithms',
        'Thomas H. Cormen',
        'MIT Press',
        2022,
        1,
        5,
        5
    ),
    (
        '9780073523323',
        'Operating System Concepts',
        'Abraham Silberschatz',
        'Wiley',
        2018,
        1,
        4,
        4
    ),
    (
        '9780133594140',
        'Computer Networking: A Top-Down Approach',
        'James F. Kurose',
        'Pearson',
        2021,
        1,
        4,
        4
    ),
    (
        '9780078022159',
        'Database System Concepts',
        'Abraham Silberschatz',
        'McGraw Hill',
        2019,
        1,
        5,
        5
    ),
    (
        '9780133943030',
        'Software Engineering: A Practitioners Approach',
        'Roger S. Pressman',
        'McGraw Hill',
        2014,
        1,
        3,
        3
    ),
    (
        '9789355423485',
        'Let Us C',
        'Yashavant Kanetkar',
        'BPB Publications',
        2022,
        1,
        5,
        5
    ),
    (
        '9780132350884',
        'Clean Code: A Handbook of Agile Software Craftsmanship',
        'Robert C. Martin',
        'Prentice Hall',
        2008,
        1,
        3,
        3
    ),
    (
        '9781491950296',
        'Learning JavaScript Design Patterns',
        'Addy Osmani',
        'O Reilly Media',
        2017,
        1,
        3,
        3
    );
-- Members Data
INSERT INTO members (
        member_id,
        name,
        email,
        phone,
        member_type,
        join_date,
        status
    )
VALUES (
        1,
        'Abhinav Arya',
        'abhinav.it2024-25@recabn.ac.in',
        '6387220455',
        'student',
        DATE_SUB(CURDATE(), INTERVAL 651 DAY),
        'active'
    ),
    (
        2,
        'Abhishek Kumar Kalaujiya',
        'abhishekk.it2024-25@recabn.ac.in',
        '7236940904',
        'student',
        DATE_SUB(CURDATE(), INTERVAL 652 DAY),
        'active'
    ),
    (
        3,
        'Abhishek Paswan',
        'abhishek.it2024-25@recabn.ac.in',
        '9555713050',
        'student',
        DATE_SUB(CURDATE(), INTERVAL 653 DAY),
        'active'
    ),
    (
        4,
        'Abhishek Rao',
        'abhishek2.it2024-25@recabn.ac.in',
        '9170584114',
        'student',
        DATE_SUB(CURDATE(), INTERVAL 654 DAY),
        'active'
    ),
    (
        5,
        'Adarsh Kasaudhan',
        'adarsh.ee2024*25@recabn.ac.in',
        '9580146472',
        'student',
        DATE_SUB(CURDATE(), INTERVAL 655 DAY),
        'active'
    ),
    (
        6,
        'Aditya Kumar',
        'aditya.it2024-25@recabn.ac.in',
        '9236022959',
        'student',
        DATE_SUB(CURDATE(), INTERVAL 656 DAY),
        'active'
    ),
    (
        7,
        'Agam Pandey',
        'agampandey80@gmail.com',
        '8009730370',
        'student',
        DATE_SUB(CURDATE(), INTERVAL 657 DAY),
        'active'
    ),
    (
        8,
        'Akanksha Gautam',
        'akanksha.it2024-25@recabn.ac.in',
        '8542859711',
        'student',
        DATE_SUB(CURDATE(), INTERVAL 658 DAY),
        'active'
    ),
    (
        9,
        'Akash Gaur',
        'akash.it2024-25@recabn.ac.in',
        '7234890948',
        'student',
        DATE_SUB(CURDATE(), INTERVAL 659 DAY),
        'active'
    ),
    (
        10,
        'Aman Saroj',
        'amansaroj800@gmail.com',
        '9794219633',
        'student',
        DATE_SUB(CURDATE(), INTERVAL 660 DAY),
        'active'
    ),
    (
        11,
        'Amit Yadav',
        'amit301206@gmail.com',
        '9026208270',
        'student',
        DATE_SUB(CURDATE(), INTERVAL 661 DAY),
        'active'
    ),
    (
        12,
        'Amrita Kumari',
        'amrita.it2024-25@recabn.ac.in',
        '6393428875',
        'student',
        DATE_SUB(CURDATE(), INTERVAL 662 DAY),
        'active'
    ),
    (
        13,
        'Anand',
        'srk65440@gmail.com',
        '9198931229',
        'student',
        DATE_SUB(CURDATE(), INTERVAL 663 DAY),
        'active'
    ),
    (
        14,
        'Ananya Chaudhary',
        'chaudharyananya171@gmail.com',
        '9696190265',
        'student',
        DATE_SUB(CURDATE(), INTERVAL 664 DAY),
        'active'
    ),
    (
        15,
        'Anikesh Kumar',
        'anikesh.it2024-25@recabn.ac.in',
        '0000000015',
        'student',
        DATE_SUB(CURDATE(), INTERVAL 665 DAY),
        'active'
    ),
    (
        16,
        'Anjali Saroj',
        'anjali.it2024-25@recabn.ac.in',
        '9236559768',
        'student',
        DATE_SUB(CURDATE(), INTERVAL 666 DAY),
        'active'
    ),
    (
        17,
        'Ankit Gupta',
        'ankit.it2024-25@recabn.ac.in',
        '8072961365',
        'student',
        DATE_SUB(CURDATE(), INTERVAL 667 DAY),
        'active'
    ),
    (
        18,
        'Ankit Kumar Verma',
        'ankit2.it2024-25@recabn.ac.in',
        '7460870791',
        'student',
        DATE_SUB(CURDATE(), INTERVAL 668 DAY),
        'active'
    ),
    (
        19,
        'Ankur Singh',
        'ankur.it2024-25@recabn.ac.in',
        '6388954027',
        'student',
        DATE_SUB(CURDATE(), INTERVAL 669 DAY),
        'active'
    ),
    (
        20,
        'Anoop Mishra',
        'anoop.it2024-25@recabn.ac.in',
        '8115003469',
        'student',
        DATE_SUB(CURDATE(), INTERVAL 670 DAY),
        'active'
    ),
    (
        21,
        'Ansh Jaiswal',
        'ansh.it2024-25@recabn.ac.in',
        '9026964627',
        'student',
        DATE_SUB(CURDATE(), INTERVAL 671 DAY),
        'active'
    ),
    (
        22,
        'Arpit Kumar',
        'arpitkumar6750@gmail.com',
        '7275413213',
        'student',
        DATE_SUB(CURDATE(), INTERVAL 672 DAY),
        'active'
    ),
    (
        23,
        'Aryan',
        'aryan.it2024-25@recabn.ac.in',
        '8082572006',
        'student',
        DATE_SUB(CURDATE(), INTERVAL 673 DAY),
        'active'
    ),
    (
        24,
        'Ayushi Rana',
        'ayushi.it2024-25@recabn.ac.in',
        '9044391460',
        'student',
        DATE_SUB(CURDATE(), INTERVAL 674 DAY),
        'active'
    ),
    (
        25,
        'Chitranshu',
        'chitranshu.it2024-25@recabn.ac.in',
        '9453232579',
        'student',
        DATE_SUB(CURDATE(), INTERVAL 675 DAY),
        'active'
    ),
    (
        26,
        'Gagan Kumar',
        'gagan.it2024-25@recabn.ac.in',
        '6395825433',
        'student',
        DATE_SUB(CURDATE(), INTERVAL 676 DAY),
        'active'
    ),
    (
        27,
        'Gunjan Singh',
        'gunjan.it2024-25@recabn.ac.in',
        '7417687994',
        'student',
        DATE_SUB(CURDATE(), INTERVAL 677 DAY),
        'active'
    ),
    (
        28,
        'Harishankar Prajapati',
        'harishankar.it2024-25@recabn.ac.in',
        '7991917123',
        'student',
        DATE_SUB(CURDATE(), INTERVAL 678 DAY),
        'active'
    ),
    (
        29,
        'Harsh Shukla',
        'harsh.it2024-25@recabn.ac.in',
        '7905221160',
        'student',
        DATE_SUB(CURDATE(), INTERVAL 679 DAY),
        'active'
    ),
    (
        30,
        'Hrittik Maurya',
        'hrittik.it2024-25@gmail.com',
        '9026990205',
        'student',
        DATE_SUB(CURDATE(), INTERVAL 680 DAY),
        'active'
    ),
    (
        31,
        'Kartikeya Mishra',
        'kartikeya.it2024-25@recabn.ac.in',
        '9415461111',
        'student',
        DATE_SUB(CURDATE(), INTERVAL 681 DAY),
        'active'
    ),
    (
        32,
        'Kuldeep Kumar',
        'kuldeep.it2024-25@recabn.ac.in',
        '8419833132',
        'student',
        DATE_SUB(CURDATE(), INTERVAL 682 DAY),
        'active'
    ),
    (
        33,
        'Manish Yadav',
        'manish.it2024-25@recabn.ac.in',
        '8707011362',
        'student',
        DATE_SUB(CURDATE(), INTERVAL 683 DAY),
        'active'
    ),
    (
        34,
        'Manvendra Singh',
        'manvendra.it2024-25@recabn.ac.in',
        '6394860698',
        'student',
        DATE_SUB(CURDATE(), INTERVAL 684 DAY),
        'active'
    ),
    (
        35,
        'Mayank Soni',
        'mayank.it2024-25@recabn.ac.in',
        '7460899718',
        'student',
        DATE_SUB(CURDATE(), INTERVAL 685 DAY),
        'active'
    ),
    (
        36,
        'Meraj Ali',
        'meraj.ee2024-25@recabn.ac.in',
        '9616850215',
        'student',
        DATE_SUB(CURDATE(), INTERVAL 686 DAY),
        'active'
    ),
    (
        37,
        'Mohammad Asif',
        'asif.it2024-25@recabn.ac.in',
        '9956514860',
        'student',
        DATE_SUB(CURDATE(), INTERVAL 687 DAY),
        'active'
    ),
    (
        38,
        'Naresh Kumawat',
        'bhanwarlalkumawat850@gmail.com',
        '7891881050',
        'student',
        DATE_SUB(CURDATE(), INTERVAL 688 DAY),
        'active'
    ),
    (
        39,
        'Pradeep Kumar',
        'pradeep.it2024-25@recabn.ac.in',
        '9315540970',
        'student',
        DATE_SUB(CURDATE(), INTERVAL 689 DAY),
        'active'
    ),
    (
        40,
        'Pranjal Srivastava',
        'pranjalkayasth01@gmail.com',
        '9236776990',
        'student',
        DATE_SUB(CURDATE(), INTERVAL 690 DAY),
        'active'
    ),
    (
        41,
        'Prashant Kumar',
        'prashantkumar.it2024-25@recabn.ac.in',
        '8603003011',
        'student',
        DATE_SUB(CURDATE(), INTERVAL 691 DAY),
        'active'
    ),
    (
        42,
        'Prince Kannaujiya',
        'prince.it2024-25@recabn.ac.in',
        '7348475549',
        'student',
        DATE_SUB(CURDATE(), INTERVAL 692 DAY),
        'active'
    ),
    (
        43,
        'Priya Dubey',
        'pd278719@gmail.com',
        '8810811292',
        'student',
        DATE_SUB(CURDATE(), INTERVAL 693 DAY),
        'active'
    ),
    (
        44,
        'Priyansh',
        'priyanshawasthipk@gmail.com',
        '9236942702',
        'student',
        DATE_SUB(CURDATE(), INTERVAL 694 DAY),
        'active'
    ),
    (
        45,
        'Raj Kumar',
        'rajengineerdm@gmail.com',
        '7255806004',
        'student',
        DATE_SUB(CURDATE(), INTERVAL 695 DAY),
        'active'
    ),
    (
        46,
        'Rishi Kumar Pathak',
        'rpathak.it2024-25@recabn.ac.in',
        '9955059266',
        'student',
        DATE_SUB(CURDATE(), INTERVAL 696 DAY),
        'active'
    ),
    (
        47,
        'Ritesh Kumar',
        'ritesh.it2024-25@recabn.ac.in',
        '9721164534',
        'student',
        DATE_SUB(CURDATE(), INTERVAL 697 DAY),
        'active'
    ),
    (
        48,
        'Sahil Kumar',
        'sahilkumar572006@gmail.com',
        '9936773144',
        'student',
        DATE_SUB(CURDATE(), INTERVAL 698 DAY),
        'active'
    ),
    (
        49,
        'Sahil Singh',
        'sahils.it2024-25@recabn.ac.in',
        '7379443514',
        'student',
        DATE_SUB(CURDATE(), INTERVAL 699 DAY),
        'active'
    ),
    (
        50,
        'Sandip Kumar',
        'sandipkumarambesh@gmail.com',
        '7037706619',
        'student',
        DATE_SUB(CURDATE(), INTERVAL 700 DAY),
        'active'
    ),
    (
        51,
        'Sankit Kumar',
        'sankit.it2024-25@recabn.ac.in',
        '7900562898',
        'student',
        DATE_SUB(CURDATE(), INTERVAL 701 DAY),
        'active'
    ),
    (
        52,
        'Saransh Sonkar',
        'sauryasonkar7398@gmail.com',
        '7007132250',
        'student',
        DATE_SUB(CURDATE(), INTERVAL 702 DAY),
        'active'
    ),
    (
        53,
        'Shailesh Kumar',
        'shailesh.it2024-25@recabn.ac.in',
        '6387551077',
        'student',
        DATE_SUB(CURDATE(), INTERVAL 703 DAY),
        'active'
    ),
    (
        54,
        'Shivani Maurya',
        'shivani.it2024-25@recabn.ac.in',
        '7233840570',
        'student',
        DATE_SUB(CURDATE(), INTERVAL 704 DAY),
        'active'
    ),
    (
        55,
        'Shyam Babu',
        'dipukumar739843@gmail.com',
        '7398437133',
        'student',
        DATE_SUB(CURDATE(), INTERVAL 705 DAY),
        'active'
    ),
    (
        56,
        'Smriti Maurya',
        'smriti.7629205@gmail.com',
        '9453080858',
        'student',
        DATE_SUB(CURDATE(), INTERVAL 706 DAY),
        'active'
    ),
    (
        57,
        'Suyash Maurya',
        'suyash.it2024-25@recabn.ac.in',
        '8840006395',
        'student',
        DATE_SUB(CURDATE(), INTERVAL 707 DAY),
        'active'
    ),
    (
        58,
        'Ujjwal Kumar',
        'ujjwal.it2024-25@recabn.ac.in',
        '7668133124',
        'student',
        DATE_SUB(CURDATE(), INTERVAL 708 DAY),
        'active'
    ),
    (
        59,
        'Uplakshay Vishwakarma',
        'uplakshay.it2024-25@recabn.ac.in',
        '9984829996',
        'student',
        DATE_SUB(CURDATE(), INTERVAL 709 DAY),
        'active'
    ),
    (
        60,
        'Utsav Tiwari',
        'utsavtiwari928@gmail.com',
        '7522093698',
        'student',
        DATE_SUB(CURDATE(), INTERVAL 710 DAY),
        'active'
    ),
    (
        61,
        'Vishal Patel',
        'vishal.it2024-25@recabn.ac.in',
        '8419836842',
        'student',
        DATE_SUB(CURDATE(), INTERVAL 711 DAY),
        'active'
    ),
    (
        62,
        'Vishnu Pratap Singh',
        'vishnu.it2024-25@recabn.ac.in',
        '9335870454',
        'student',
        DATE_SUB(CURDATE(), INTERVAL 712 DAY),
        'active'
    ),
    (
        63,
        'Yogendra',
        'yogendra.it2024-25@recabn.ac.in',
        '9721757738',
        'student',
        DATE_SUB(CURDATE(), INTERVAL 713 DAY),
        'active'
    ),
    (
        64,
        'Sourya Pratap Singh',
        'souryapratapsingh0008@gmail.com',
        '9569726867',
        'student',
        DATE_SUB(CURDATE(), INTERVAL 714 DAY),
        'active'
    ),
    (
        65,
        'Veenu Yadav',
        'yveenu4@gmail.com',
        '9696573415',
        'student',
        DATE_SUB(CURDATE(), INTERVAL 715 DAY),
        'active'
    );