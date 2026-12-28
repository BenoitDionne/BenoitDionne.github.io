/**************************************************************************
 *  javascript codes for my personal website
 *   Benoit Dionne, August 2015
 **************************************************************************/

/* My name */
var MyName = "Benoit Dionne";

/* Location of my website */
var home_page_en = location_bd+"welcome.html";
var home_page_fr = location_bd+"bienvenue.html";

/* Name of the website */
var MStexte = "D&eacute;partement de math&eacute;matiques et de statistique<br>Benoit Dionne";
var MStext = "Department of Mathematics and Statistics<br>Benoit Dionne";

/* Web site of the Department */
var dept_website_fr = location_dept_fr;
var dept_website_en = location_dept_en;

/* U of O home page */
var uo_home_page_fr = "http://www.uottawa.ca/fr";
var uo_home_page_en = "http://www.uottawa.ca/en";

/******************************************************************
 * Main Ottawa website
 ******************************************************************/
var uOttawa = new item
    ("Universit&eacute; d'Ottawa", "University of Ottawa",
     uo_home_page_fr, uo_home_page_en, null, null, null,
     "uOttawa", "_blank", "uOttawa");
websites[websites_nbr++] = uOttawa;

/******************************************************************
 * Section in construction
 ******************************************************************/
var construction = new myImage
    (images_dir+"page_construction.gif", "", "",
     "en construction", "in construction", "", "");

/******************************************************************
 * Main menu
 ******************************************************************/
var welcomeMenu = new item
    ("Acceuil", "Home",
     home_page_fr, home_page_en, null, null, null,
     "welcomeMenu", "_self", "welcomeMenu");

/* Map of the web site */
var plan = new item("Plan du site", "Site Map",
		    location_bd+"plan/plan_fr.html",
		    location_bd+"plan/plan_en.html", null, null, null,
		    "planMenu", "_self", "planMenu");
websites[websites_nbr++] = plan;

/* Department of Math. and Stat. */
var MSdept = new item("D&eacute;partement", "Department",
		      dept_website_fr, dept_website_en, null, null, null,
		      "dept_math_stat", "_self", "dept_math_stat");
websites[websites_nbr++] = MSdept;

/******************************************************************
 * under welcomeMenu
 ******************************************************************/
/* Websites about teaching */
var teachMenu = new item
    ("Enseignement", "Teaching",
     location_bd+"teaching/teaching_fr.html",
     location_bd+"teaching/teaching_en.html", null, null, null,
     "teachMenu", "_self", "teachMenu");
websites[websites_nbr++] = teachMenu;

/* Research */
var researchMenu = new item
    ("Recherche", "Research",
     location_bd+"research/research_fr.html",
     location_bd+"research/research_en.html", null, null, null,
     "researchMenu", "_self", "researchMenu");
websites[websites_nbr++] = researchMenu;

/* Mathematics and statistics contents */
var mathMenu = new item
    ("Les Math&eacute;matiques et la statistique", "Mathematics and Statistics",
     location_bd+"math_stat/math_stat_fr.html",
     location_bd+"math_stat/math_stat_en.html", null, null, null,
     "mathMenu", "_self", "mathMenu");
websites[websites_nbr++] = mathMenu;

/******************************************************************
 * under teachMenu
 ******************************************************************/
/* FAQ for Mobius */
var Mobius = new item
    ("M&ouml;bius : Foire aux questions",
     "M&ouml;bius : Frequently Asked Questions",
     location_bd+"teaching/Mobius/Mobius_fr.html",
     location_bd+"teaching/Mobius/Mobius_en.html", null, null, null,
     "Mobius", "_self", "Mobius");
websites[websites_nbr++] = Mobius;

/* Mobius administration */
var Mbs = new item
    ("M&ouml;bius pour les enseignants",
     "M&ouml;bius for the Instructors",
     location_bd+"teaching/Mobius_Admin/Mobius_fr.html",
     location_bd+"teaching/Mobius_Admin/Mobius_en.html", null, null, null,
     "Mbs", "_self", "Mbs");
websites[websites_nbr++] = Mbs;

/* Calculus text book */
var LectureNotes = new item
    ("Notes de cours", "Lecture notes",
     location_bd+"teaching/lecture_notes_fr.html",
     location_bd+"teaching/lecture_notes_en.html", null, null, null,
     "LectureNotes", "_self", "LectureNotes");
websites[websites_nbr++] = LectureNotes;

/******************************************************************
 *  under mathMenu
 ******************************************************************/
/* Applications of Mathematics and Statistics */
var math_impact = new item
    ("L'utilit&eacute; des math&eacute;matiques et de la statistique",
     "Impact of Mathematics and Statistics",
     location_bd+"math_stat/applied_math_fr.html",
     location_bd+"math_stat/applied_math_en.html",
     null, null, null, "math_impact", "_self", "math_impact");
websites[websites_nbr++] = math_impact;

/* Math. Contents */
var math_chaos = new item
    ("Chaos et fractales", "Chaos and Fractals",
     location_bd+"math_stat/fractal/fractal_fr.html",
     location_bd+"math_stat/fractal/fractal_en.html",
     null, null, null, "math_chaos", "_self", "math_chaos");
websites[websites_nbr++] = math_chaos;

/* Intro to Matlab */
var matlab = new item
    ("Introduction &agrave; Matlab", "Introduction to Matlab",
     location_bd+"math_stat/matlab/matlab_fr.html",
     location_bd+"math_stat/matlab/matlab_en.html",
     null, null, null, "matlab", "_self", "matlab");
websites[websites_nbr++] = matlab;

/* Intro to Maple */
var maple = new item
    ("Introduction &agrave; Maple", "Introduction to Maple",
     location_bd+"math_stat/maple/maple_fr.html",
     location_bd+"math_stat/maple/maple_en.html",
     null, null, null, "maple", "_self", "maple");
websites[websites_nbr++] = maple;

/******************************************************************
 *  under Mbs
 ******************************************************************/
/* Using Mobius */
var Mbs_using = new item
    ("Comment utiliser M&ouml;bius",
     "How to Use M&ouml;bius", Mbs.url_fr,
     /*     location_bd+"teaching/Mobius_Admin/Mbs_using_fr.html",*/
     location_bd+"teaching/Mobius_Admin/Mbs_using_en.html", null, null, null,
     "Mbs_using", "_self", "Mbs_using");
websites[websites_nbr++] = Mbs_using;

/* Using Mobius with BrightSpace */
var Mbs_using_BS = new item
    ("Comment utiliser M&ouml;bius avec BrightSpace",
     "How to Use M&ouml;bius with BrightSpace", Mbs.url_fr,
     /*     location_bd+"teaching/Mobius_Admin/Mbs_using_BS_fr.html",*/
     location_bd+"teaching/Mobius_Admin/Mbs_using_BS_en.html", null, null, null,
     "Mbs_using_BS", "_self", "Mbs_using_BS");
websites[websites_nbr++] = Mbs_using_BS;

/* Creating content */
var Mbs_content = new item
    ("Cr&eacute;er le contenu pour M&ouml;bius",
     "Creating Content for M&ouml;bius", Mbs.url_fr,
     /*     location_bd+"teaching/Mobius_Admin/Mbs_content_fr.html",*/
     location_bd+"teaching/Mobius_Admin/Mbs_content_en.html", null, null, null,
     "Mbs_content", "_self", "Mbs_content");
websites[websites_nbr++] = Mbs_content;

/******************************************************************
 *  under Mbs_using
 ******************************************************************/
/* Previewing questions */
var Mbs_quest_prev = new item
    ("Visionner les Questions", "Previewing Questions",  Mbs.url_fr,
     /*     location_bd+"teaching/Mobius_Admin/Mbs_quest_prev_fr.html",*/
     location_bd+"teaching/Mobius_Admin/Mbs_quest_prev_en.html", null,
     null, null, "Mbs_quest_prev", "_self", "Mbs_quest_prev");
websites[websites_nbr++] = Mbs_quest_prev;

/* Creating assignments */
var Mbs_assign = new item
    ("Comment cr&eacute;er des devoirs", "How to Create Assignments",
     Mbs.url_fr,
     /*     location_bd+"teaching/Mobius_Admin/Mbs_assign_fr.html",*/
     location_bd+"teaching/Mobius_Admin/Mbs_assign_en.html", null,
     null, null, "Mbs_assign", "_self", "Mbs_assign");
websites[websites_nbr++] = Mbs_assign;

/* Policies for assignments */
var Mbs_policy = new item
    ("R&egrave;gles pour les devoirs", "Rules for the Assignments",
     Mbs.url_fr,
     /*     location_bd+"teaching/Mobius_Admin/Mbs_policy_fr.html",*/
     location_bd+"teaching/Mobius_Admin/Mbs_policy_en.html", null,
     null, null, "Mbs_policy", "_self", "Mbs_policyv");
websites[websites_nbr++] = Mbs_policy;

/* Creating adaptive assignments */
var Mbs_adaptive = new item
    ("Comment cr&eacute;er des devoirs adaptatifs",
     "How to Create Adaptive Assignments", Mbs.url_fr,
     /*     location_bd+"teaching/Mobius_Admin/Mbs_adaptive_fr.html",*/
     location_bd+"teaching/Mobius_Admin/Mbs_adaptive_en.html", null,
     null, null, "Mbs_adaptive", "_self", "Mbs_adaptive");
websites[websites_nbr++] = Mbs_adaptive;

/* Creating assignments */
var Mbs_cloning = new item
    ("Clonage", "Cloning", Mbs.url_fr,
     /*     location_bd+"teaching/Mobius_Admin/Mbs_cloning_fr.html",*/
     location_bd+"teaching/Mobius_Admin/Mbs_cloning_en.html", null,
     null, null, "Mbs_cloning", "_self", "Mbs_cloning");
websites[websites_nbr++] = Mbs_cloning;

/* Proctor tools */
var Mbs_proctor = new item
    ("Outils pour les surveillants", "Proctor Tools", Mbs.url_fr,
     /*     location_bd+"teaching/Mobius_Admin/Mbs_proctor_fr.html",*/
     location_bd+"teaching/Mobius_Admin/Mbs_proctor_en.html", null,
     null, null, "Mbs_proctor", "_self", "Mbs_proctor");
websites[websites_nbr++] = Mbs_proctor;

/* Reviewing and modifying grades */
var Mbs_grade_review = new item
    ("R&eacute;viser des notes", "Reviewing Grades", Mbs.url_fr,
     /*     location_bd+"teaching/Mobius_Admin/Mbs_grade_review_fr.html",*/
     location_bd+"teaching/Mobius_Admin/Mbs_grade_review_en.html", null,
     null, null, "Mbs_grade_review", "_self", "Mbs_grade_review");
websites[websites_nbr++] = Mbs_grade_review;

/* Exporting grades from Mobius to BrightSpace */
var Mbs_grades = new item
    ("Comment exporter les notes", "How to Export Grades", Mbs.url_fr,
     /*     location_bd+"teaching/Mobius_Admin/Mbs_grades_fr.html",*/
     location_bd+"teaching/Mobius_Admin/Mbs_grades_en.html", null,
     null, null, "Mbs_grades", "_self", "Mbs_grades");
websites[websites_nbr++] = Mbs_grades;

/* Exporting and importing questions and assignments */
var Mbs_management = new item
    ("G&eacute;rer les questions et devoirs",
     "Managing Questions and Assignments", Mbs.url_fr,
     /*     location_bd+"teaching/Mobius_Admin/Mbs_management_fr.html",*/
     location_bd+"teaching/Mobius_Admin/Mbs_management_en.html", null,
     null, null, "Mbs_management", "_self", "Mbs_management");
websites[websites_nbr++] = Mbs_management;

/* Ownership of an assignment */
var Mbs_owner = new item
    ("Qui a affich&eacute; ce devoir?", "Who Posted this Assignment?",
     Mbs.url_fr,
     /*     location_bd+"teaching/Mobius_Admin/Mbs_owner_fr.html",*/
     location_bd+"teaching/Mobius_Admin/Mbs_owner_en.html", null,
     null, null, "Mbs_owner", "_self", "Mbs_owner");
websites[websites_nbr++] = Mbs_owner;

/******************************************************************
 *  under Mbs_using_BS
 ******************************************************************/
/* Creating a link to a class on Mobius */
var Mbs_link_class = new item
    ("Cr&eacute;er un lien &agrave; un cours sur M&ouml;bius",
     "Creating a Link to a Class on M&ouml;bius", Mbs.url_fr,
     /*     location_bd+"teaching/Mobius_Admin/Mbs_link_class_fr.html",*/
     location_bd+"teaching/Mobius_Admin/Mbs_link_class_en.html", null,
     null, null, "Mbs_link_class", "_self", "Mbs_link_class");
websites[websites_nbr++] = Mbs_link_class;

/* BrighSpace module for Mobius assignments */
var Mbs_BS_module = new item
    ("Module de BrightSpace pour les devoirs sur M&ouml;bius",
     "BrighSpace Module for M&ouml;bius Assignments", Mbs.url_fr,
     /*     location_bd+"teaching/Mobius_Admin/Mbs_BS_module_fr.html",*/
     location_bd+"teaching/Mobius_Admin/Mbs_BS_module_en.html", null,
     null, null, "Mbs_BS_module", "_self", "Mbs_BS_module");
websites[websites_nbr++] = Mbs_BS_module;

/* Creating links to assignments on Mobius */
var Mbs_link_assign = new item
    ("Cr&eacute;er les liens aux devoirs sur M&ouml;bius",
     "Creating Links to Assignments on M&ouml;bius", Mbs.url_fr,
     /*     location_bd+"teaching/Mobius_Admin/Mbs_link_assign_fr.html",*/
     location_bd+"teaching/Mobius_Admin/Mbs_link_assign_en.html", null,
     null, null, "Mbs_link_assign", "_self", "Mbs_link_assign");
websites[websites_nbr++] = Mbs_link_assign;

/* Creating a link to Gradebook on Mobius */
var Mbs_link_gradebook = new item
    ("Cr&eacute;er un lien &agrave; Gradebook sur M&ouml;bius",
     "Creating a Link to Gradebbok on M&ouml;bius", Mbs.url_fr,
     /*     location_bd+"teaching/Mobius_Admin/Mbs_link_gradebook_fr.html",*/
     location_bd+"teaching/Mobius_Admin/Mbs_link_gradebook_en.html", null,
     null, null, "Mbs_link_gradebook", "_self", "Mbs_link_gradebook");
websites[websites_nbr++] = Mbs_link_gradebook;

/* Some information on BrightSpace */
var Mbs_brightspace = new item
    ("Quelques fonctionnalit&eacute;s de BrightSpace",
     "Some Features of BrightSpace", Mbs.url_fr,
     /*     location_bd+"teaching/Mobius_Admin/Mbs_brightspace_fr.html",*/
     location_bd+"teaching/Mobius_Admin/Mbs_brightspace_en.html", null,
     null, null, "Mbs_brightspace", "_self", "Mbs_brightspace");
websites[websites_nbr++] = Mbs_brightspace;

/******************************************************************
 *  under Mbs_content
 ******************************************************************/
/* Mobius structure */
var Mbs_structure = new item
    ("Structure de M&ouml;bius", "M&ouml;bius Structure", Mbs.url_fr,
     /*     location_bd+"teaching/Mobius_Admin/Mbs_structure_fr.html",*/
     location_bd+"teaching/Mobius_Admin/Mbs_structure_en.html", null,
     null, null, "Mbs_structure", "_self", "Mbs_structure");
websites[websites_nbr++] = Mbs_structure;

/* Mobius content */
var Mbs_quest_creat = new item
    ("Cr&eacute;er des questions pour M&ouml;bius",
     "Creating Questions for M&ouml;bius", Mbs.url_fr,
     /*     location_bd+"teaching/Mobius_Admin/Mbs_quest_creat_fr.html",*/
     location_bd+"teaching/Mobius_Admin/Mbs_quest_creat_en.html", null,
     null, null, "Mbs_quest_creat", "_self", "Mbs_quest_creat");
websites[websites_nbr++] = Mbs_quest_creat;

/******************************************************************
 *  under Mbs_quest_creat
 ******************************************************************/
var Mbs_maple_graded = new item
    ("Questions corrig&eacute;es par Maple",
     "Maple Graded Questions", Mbs.url_fr,
     /*     location_bd+"teaching/Mobius_Admin/Mbs_maple_graded_fr.html",*/
     location_bd+"teaching/Mobius_Admin/Mbs_maple_graded_en.html", null,
     null, null, "Mbs_maple_graded", "_self", "Mbs_maple_graded");
websites[websites_nbr++] = Mbs_maple_graded;

var Mbs_algo = new item
    ("Sections pour les algorithmes", "Algorithm Section", Mbs.url_fr,
     /*     location_bd+"teaching/Mobius_Admin/Mbs_algo_fr.html",*/
     location_bd+"teaching/Mobius_Admin/Mbs_algo_en.html", null,
     null, null, "Mbs_algo", "_self", "Mbs_algo");
websites[websites_nbr++] = Mbs_algo;

var Mbs_algo_maple = new item
    ("Sections pour les algorithmes avec Maple",
     "Algorithm Section with Maple", Mbs.url_fr,
     /*     location_bd+"teaching/Mobius_Admin/Mbs_algo_maple_fr.html",*/
     location_bd+"teaching/Mobius_Admin/Mbs_algo_maple_en.html", null,
     null, null, "Mbs_algo_maple", "_self", "Mbs_algo_maple");
websites[websites_nbr++] = Mbs_algo_maple;

/* Maple Math App */
var Mbs_math_app = new item
    ("Math Apps","Math Apps", Mbs.url_fr,
     /*     location_bd+"teaching/Mobius_Admin/Mbs_math_app_fr.html",*/
     location_bd+"teaching/Mobius_Admin/Mbs_math_app_en.html", null,
     null, null, "Mbs_math_app", "_self", "Mbs_math_app");
websites[websites_nbr++] = Mbs_math_app;

/******************************************************************
 *  under math_chaos
 ******************************************************************/

/* Chaos and Fractal */

var fractal0 = new item
    ("Syst&egrave;mes dynamiques discrets", "Discrete Dynamical Ssystems",
     location_bd+"math_stat/fractal/fractal0_fr.html",
     location_bd+"math_stat/fractal/fractal0_en.html",
     null, null, null, "fractal0", "_top", "fractal0");
websites[websites_nbr++] = fractal0;

var fractal1 = new item
    ("Comportement chaotique", "Chaotic Behaviour",
     location_bd+"math_stat/fractal/fractal1_fr.html",
     location_bd+"math_stat/fractal/fractal1_en.html",
     null, null, null, "fractal1", "_top", "fractal1");
websites[websites_nbr++] = fractal1;

var fractal2 = new item
    ("Syst&egrave;mes it&eacute;ratifs de fonctions",
     "Iterative Function Systems",
     location_bd+"math_stat/fractal/fractal2_fr.html",
     location_bd+"math_stat/fractal/fractal2_en.html",
     null, null, null, "fractal2", "_top", "fractal2");
websites[websites_nbr++] = fractal2;

var fractal3 = new item
    ("Dimensions fractales", "Fractal Dimensions",
     location_bd+"math_stat/fractal/fractal3_fr.html",
     location_bd+"math_stat/fractal/fractal3_en.html",
     null, null, null, "fractal3", "_top", "fractal3");
websites[websites_nbr++] = fractal3;

var fractal4A = new item
    ("Les ensembles de Julia : 1<sup>er</sup> partie", "Julia Sets : Part 1",
     location_bd+"math_stat/fractal/fractal4A_fr.html",
     location_bd+"math_stat/fractal/fractal4A_en.html",
     null, null, null, "fractal4A", "_top", "fractal4A");
websites[websites_nbr++] = fractal4A;

var fractal4B = new item
    ("Les ensembles de Julia : 2<sup>e</sup> partie", "Julia Sets : Part 2",
     location_bd+"math_stat/fractal/fractal4B_fr.html",
     location_bd+"math_stat/fractal/fractal4B_en.html",
     null, null, null, "fractal4B", "_top", "fractal4B");
websites[websites_nbr++] = fractal4B;

var fractal4C = new item
    ("Les ensembles de Julia : 3<sup>e</sup> partie", "Julia Sets : Part 3",
     location_bd+"math_stat/fractal/fractal4C_fr.html",
     location_bd+"math_stat/fractal/fractal4C_en.html",
     null, null, null, "fractal4C", "_top", "fractal4C");
websites[websites_nbr++] = fractal4C;

var fractal5 = new item
    ("L'ensemble de Mandelbrot", "Mandelbrot Set",
     location_bd+"math_stat/fractal/fractal5_fr.html",
     location_bd+"math_stat/fractal/fractal5_en.html",
     null, null, null, "fractal5", "_top", "fractal5");
websites[websites_nbr++] = fractal5;

/******************************************************************
 *  under Matlab
 ******************************************************************/

var matlabAlg = new item
    ("Alg&egrave;bre", "Algebra",
     location_bd+"math_stat/matlab/algebra_fr.html",
     location_bd+"math_stat/matlab/algebra_en.html",
     null, null, null, "matlabAlg", "_top", "matlabAlg");
websites[websites_nbr++] = matlabAlg;

var matlabPlot = new item
    ("Repr&eacute;sentations visuelles", "Visual Representations",
     location_bd+"math_stat/matlab/plots_fr.html",
     location_bd+"math_stat/matlab/plots_en.html",
     null, null, null, "matlabPlot", "_top", "matlabPlot");
websites[websites_nbr++] = matlabPlot;

var matlabFunct = new item
    ("Fonctions", "Functions",
     location_bd+"math_stat/matlab/functions_fr.html",
     location_bd+"math_stat/matlab/functions_en.html",
     null, null, null, "matlabFunct", "_top", "matlabFunct");
websites[websites_nbr++] = matlabFunct;

var matlabComp = new item
    ("Calculs num&eacute;riques", "Numerical Computations",
     location_bd+"math_stat/matlab/computations_fr.html",
     location_bd+"math_stat/matlab/computations_en.html",
     null, null, null, "matlabComp", "_top", "matlabComp");
websites[websites_nbr++] = matlabComp;

var matlabProgr = new item
    ("Programmation", "Programming",
     location_bd+"math_stat/matlab/programming_fr.html",
     location_bd+"math_stat/matlab/programming_en.html",
     null, null, null, "matlabProgr", "_top", "matlabProgr");
websites[websites_nbr++] = matlabProgr;

/******************************************************************
 *  under maple
 ******************************************************************/

var lin_alg = new item
    ("Alg&egrave;bre lin&eacute;aire", "Linear Algebra",
     location_bd+"math_stat/maple/lin_alg_fr.html",
     location_bd+"math_stat/maple/lin_alg_en.html",
     null, null, null, "lin_alg", "_top", "lin_alg");
websites[websites_nbr++] = lin_alg;

var der_int = new item
    ("Deriv&eacute;es et int&eacute;grales", "Derivatives and Integrals",
     location_bd+"math_stat/maple/der_int_fr.html",
     location_bd+"math_stat/maple/der_int_en.html",
     null, null, null, "der_int", "_top", "der_int");
websites[websites_nbr++] = der_int;

var solv_equ = new item
    ("R&eacute;soudre des &eacute;quations", "Solving Equations",
     location_bd+"math_stat/maple/solv_equ_fr.html",
     location_bd+"math_stat/maple/solv_equ_en.html",
     null, null, null, "solv_equ", "_top", "solv_equ");
websites[websites_nbr++] = solv_equ;

var data_sets = new item
    ("Manipuler des ensembles de donn&eacute;es", "Manipulating Data Sets",
     location_bd+"math_stat/maple/data_sets_fr.html",
     location_bd+"math_stat/maple/data_sets_en.html",
     null, null, null, "data_sets", "_top", "data_sets");
websites[websites_nbr++] = data_sets;

var ODE_O1 = new item
    ("EDO d'ordre un", "First Order ODE",
     location_bd+"math_stat/maple/ODE_O1_fr.html",
     location_bd+"math_stat/maple/ODE_O1_en.html",
     null, null, null, "ODE_O1", "_top", "ODE_O1");
websites[websites_nbr++] = ODE_O1;

var ODE_O2_const_coeff = new item
    ("EDO d'ordre deux avec coefficients constants",
     "Second Order ODE with Constant Coefficients",
     location_bd+"math_stat/maple/ODE_O2_const_coeff_fr.html",
     location_bd+"math_stat/maple/ODE_O2_const_coeff_en.html",
     null, null, null, "ODE_O2_const_coeff", "_top", "ODE_O2_const_coeff");
websites[websites_nbr++] = ODE_O2_const_coeff;

var ODE_O2_var_coeff = new item
    ("EDO d'ordre deux avec coefficients variables",
     "Second Order ODE with Variable Coefficients",
     location_bd+"math_stat/maple/ODE_O2_var_coeff_fr.html",
     location_bd+"math_stat/maple/ODE_O2_var_coeff_en.html",
     null, null, null, "ODE_O2_var_coeff", "_top", "ODE_O2_var_coeff");
websites[websites_nbr++] = ODE_O2_var_coeff;

var ODE_lin_systems = new item
    ("Syst&egrave;mes d'EDO lin&eacute;aires", "Systems of linear ODE",
     location_bd+"math_stat/maple/ODE_lin_systems_fr.html",
     location_bd+"math_stat/maple/ODE_lin_systems_en.html",
     null, null, null, "ODE_lin_systems", "_top", "ODE_lin_systems");
websites[websites_nbr++] = ODE_lin_systems;

var ODE_nonlin_systems = new item
    ("Syst&egrave;mes d'EDO nonlin&eacute;aires", "Systems of nonlinear ODE",
     location_bd+"math_stat/maple/ODE_nonlin_systems_fr.html",
     location_bd+"math_stat/maple/ODE_nonlin_systems_en.html",
     null, null, null, "ODE_nonlin_systems", "_top", "ODE_nonlin_systems");
websites[websites_nbr++] = ODE_nonlin_systems;

var Laplace_transf = new item
    ("Transformations de Laplace", "Laplace transforms",
     location_bd+"math_stat/maple/Laplace_transf_fr.html",
     location_bd+"math_stat/maple/Laplace_transf_en.html",
     null, null, null, "Laplace_transf", "_top", "Laplace_transf");
websites[websites_nbr++] = Laplace_transf;

var Fourier_series = new item
    ("S&eacute;ries de Fourier", "Fourier Series",
     location_bd+"math_stat/maple/Fourier_series_fr.html",
     location_bd+"math_stat/maple/Fourier_series_en.html",
     null, null, null, "Fourier_series", "_top", "Fourier_series");
websites[websites_nbr++] = Fourier_series;

var PDE = new item
    ("&Eacute;quations aux d&eacute;riv&eacute;es partielles",
     "Partial Differential Equations",
     location_bd+"math_stat/maple/PDE_fr.html",
     location_bd+"math_stat/maple/PDE_en.html",
     null, null, null, "PDE", "_top", "PDE");
websites[websites_nbr++] = PDE;

var Complex_anal = new item
    ("Analyse Complexe", "Complex Analysis",
     location_bd+"math_stat/maple/complex_anal_fr.html",
     location_bd+"math_stat/maple/complex_anal_en.html",
     null, null, null, "Complex_anal", "_top", "Complex_anal");
websites[websites_nbr++] = Complex_anal;

var Maple_programs = new item
    ("Programmation dans Maple", "Maple Programming",
     location_bd+"math_stat/maple/Maple_programs_fr.html",
     location_bd+"math_stat/maple/Maple_programs_en.html",
     null, null, null, "Maple_programs", "_top", "Maple_programs");
websites[websites_nbr++] = Maple_programs;

var math_app = new item
    ("Math Apps", "Math Apps",
     location_bd+"math_stat/maple/math_app_fr.html",
     location_bd+"math_stat/maple/math_app_en.html",
     null, null, null, "math_app", "_top", "math_app");
websites[websites_nbr++] = Maple_programs;

/******************************************************************
 *  under plan
 ******************************************************************/
/* Table of contents */
var index_websites = new item
    ("Index des sites Internets", "Index of websites",
     location_bd+"plan/index_websites_fr.html",
     location_bd+"plan/index_websites_en.html",
     null, null, null, "index_websites", "_self", "index_websites");

/******************************************************************
 * Items for teachMenu
 ******************************************************************/
var Mobius_site = new item
    ("M&ouml;bius pour UO", "M&ouml;bius for UO",
     "https://uottawa.mobius.cloud",
     "https://uottawa.mobius.cloud",
     null, null, null,
     "Mobius_site", "_blank", "Mobius_site");
websites[websites_nbr++] = Mobius_site;

/* Help Center */
var math_help = new item
    ("Centre d'aide au premier cycle", "Undergraduate Help Center",
     "https://www.uottawa.ca/faculte-sciences/carrefour-etudiant/centres-aide#centre%20d&#039;aide%20en%20math%C3%A9matiques%20et%20statistique",
     "https://www.uottawa.ca/faculty-science/student-hub/help-centres#mathematics%20and%20statistics%20help%20centre",
     null, null, null, "math_help", "_self", "math_help");
websites[websites_nbr++] = math_help;

/******************************************************************
 * Items for mathMenu
 ******************************************************************/
/* In applied_math_en.html */

/* Societe math. de France (SMF), only cited in the index of website. */
var SMFrance = new item
    ("Soci&eacute;t&eacute; Math&eacute;matique de France",
     "French Mathematical Society",
     "http://smf.emath.fr/", "http://smf.emath.fr/",
     null, null, null, "SMFrance", "_blank", "SMFrance");
websites[websites_nbr++] = SMFrance;

/* Societe de math. appliquees et industrielles de France (SMAI), only
   cited in the index of website. */
var SMAIFrance = new item
    ("Soci&eacute;t&eacute; de math&eacute;matique appliqu&eacute;es et industrielles",
     "Soci&eacute;t&eacute; de math&eacute;matique appliqu&eacute;es et industrielles",
     "http://smai.emath.fr/?lang=fr", "http://smai.emath.fr/?lang=fr",
     null, null, null, "SMAIFrance", "_blank", "SMAIFrance");
websites[websites_nbr++] = SMAIFrance;

/* Site des applications de math. par la SMAI */
var SMAIexplosion = new item
    ("L'explosion des math&eacute;matiques (SMAI)",
     "L'explosion des math&eacute;matiques (SMAI)",
     "http://smai.emath.fr/spip.php?article121&lang=fr",
     "http://smai.emath.fr/spip.php?article121&lang=fr",
     null, null, null, "SMAIexplosion", "_blank", "SMAIexplosion");
websites[websites_nbr++] = SMAIexplosion;

/* Site des applications de math. par la SMAI */
var SMAIexplosionContinue = new item
    ("Math&eacute;matiques, l'explosion continue (SMAI)",
     "Math&eacute;matiques, l'explosion continue (SMAI)",
     "http://smai.emath.fr/spip.php?article486\&lang=fr",
     "http://smai.emath.fr/spip.php?article486\&lang=fr",
     null, null, null, "SMAIexplosionContinue", "_blank",
     "SMAIexplosionContinue");
websites[websites_nbr++] = SMAIexplosionContinue;

/* Site of the applications of math. by the AMS */
var AMSmoments = new item
    ("Moments in Mathematics from the American Mathematical Society (AMS)",
     "Moments in Mathematics from the American Mathematical Society (AMS)",
     "http://www.ams.org/samplings/mathmoments/browsemoments?lang=french",
     "http://www.ams.org/ams/mathmoments.html",
     null, null, null, "AMSmoments", "_blank", "AMSmoments");
websites[websites_nbr++] = AMSmoments;

/* Site of the applications of math. by the SIAM */
var SIAMcounts = new item
    ("Math Matters, Apply It! from the Society for Industrial and Applied Mathemaitcs (SIAM)",
     "Math Matters, Apply It! from the Society for Industrial and Applied Mathemaitcs (SIAM)",
     "https://www.siam.org/programs-initiatives/education-resources/resources-for-k-12-students/math-matters-apply-it/",
     "https://www.siam.org/programs-initiatives/education-resources/resources-for-k-12-students/math-matters-apply-it/",
     null, null, null, "SIAMcounts", "_blank", "SIAMcounts"); 
websites[websites_nbr++] = SIAMcounts;

/* Site by the MAA */
var MAAcasestudies = new item
    ("Mathematics and the Real World from the Mathematical Society of America (MAA)",	  
     "Mathematics and the Real World from the Mathematical Society of America (MAA)",
     "https://maa.org/math-values/mathematics-and-the-real-world/",
     "https://maa.org/math-values/mathematics-and-the-real-world/",
     null, null, null, "MAAcasestudies", "_blank", "MAAcasestudies"); 
websites[websites_nbr++] = MAAcasestudies;

/******************************************************************
 * List of results (theorems, propositions, ...) for the seciton on
 *  chaos and fractals.
 ******************************************************************/

result = 0;
chapter = "A";
newResult("fr0_1", "Definition", "Définition", fractal0.url_en,
	  fractal0.url_fr);
newResult("fr0_2", "Definition", "Définition", fractal0.url_en,
	  fractal0.url_fr);
newResult("fr0_3", "Proposition", "Proposition", fractal0.url_en,
	  fractal0.url_fr);
newResult("fr0_4", "Theorem", "Théorème", fractal0.url_en, fractal0.url_fr,
	  "Fixed Point Theorem or Contraction Mapping Theorem",
	  "Théorème du point fixe");
newResult("fr0_5", "Proposition", "Proposition", fractal0.url_en,
	  fractal0.url_fr);
newResult("fr0_6", "Proposition", "Proposition", fractal0.url_en,
	  fractal0.url_fr);
newResult("fr0_7", "Definition", "Définition", fractal0.url_en,
	  fractal0.url_fr);
newResult("fr0_8", "Proposition", "Proposition", fractal0.url_en,
	  fractal0.url_fr);
newResult("fr0_9", "Theorem", "Théorème", fractal0.url_en, fractal0.url_fr,
	  "Period-Doubling Bifurcation",
	  "bifurcation par doublement de période");
newResult("fr0_10", "Theorem", "Théorème", fractal0.url_en, fractal0.url_fr);
newResult("fr0_11", "Theorem", "Théorème", fractal0.url_en, fractal0.url_fr,
	  "Sarkovskii", "Sarkovskii");

result = 0;
chapter = "B";
newResult("fr1_1", "Definition", "Définition", fractal1.url_en,
	  fractal1.url_fr);
newResult("fr1_2", "Definition", "Définition", fractal1.url_en,
	  fractal1.url_fr);
newResult("fr1_3", "Definition", "Définition", fractal1.url_en,
	  fractal1.url_fr);
newResult("fr1_4", "Theorem", "Théorème", fractal1.url_en, fractal1.url_fr,
	  "Jacobi", "Jacobi");
newResult("fr1_5", "Definition", "Définition", fractal1.url_en,
	  fractal1.url_fr);
newResult("fr1_6", "Proposition", "Proposition", fractal1.url_en,
	  fractal1.url_fr);
newResult("fr1_7", "Proposition", "Proposition", fractal1.url_en,
	  fractal1.url_fr);
newResult("fr1_8", "Definition", "Définition", fractal1.url_en,
	  fractal1.url_fr);
newResult("fr1_9", "Proposition", "Proposition", fractal1.url_en,
	  fractal1.url_fr);
newResult("fr1_10", "Proposition", "Proposition", fractal1.url_en,
	  fractal1.url_fr);
newResult("fr1_11", "Corollary", "Corollaire", fractal1.url_en,
	  fractal1.url_fr);
newResult("fr1_12", "Definition", "Définition", fractal1.url_en,
	  fractal1.url_fr);
newResult("fr1_13", "Definition", "Définition", fractal1.url_en,
	  fractal1.url_fr);
newResult("fr1_14", "Definition", "Définition", fractal1.url_en,
	  fractal1.url_fr);
newResult("fr1_15", "Lemma", "Lemme", fractal1.url_en, fractal1.url_fr);
newResult("fr1_16", "Lemma", "Lemme", fractal1.url_en, fractal1.url_fr);
newResult("fr1_17", "Theorem", "Théorème", fractal1.url_en, fractal1.url_fr);
newResult("fr1_18", "Theorem", "Théorème", fractal1.url_en, fractal1.url_fr);

result = 0;
chapter = "C";
newResult("fr2_1", "Proposition", "Proposition", fractal2.url_en,
	  fractal2.url_fr);
newResult("fr2_2", "Proposition", "Proposition", fractal2.url_en,
	  fractal2.url_fr);
newResult("fr2_3", "Definition", "Définition", fractal2.url_en,
	  fractal2.url_fr);
newResult("fr2_4", "Proposition", "Proposition", fractal2.url_en,
	  fractal2.url_fr);
newResult("fr2_5", "Theorem", "Théorème", fractal2.url_en, fractal2.url_fr);
newResult("fr2_6", "Definition", "Définition", fractal2.url_en,
	  fractal2.url_fr);
newResult("fr2_7", "Definition", "Définition", fractal2.url_en,
	  fractal2.url_fr);
newResult("fr2_8", "Proposition", "Proposition", fractal2.url_en,
	  fractal2.url_fr);
newResult("fr2_9", "Theorem", "Théorème", fractal2.url_en, fractal2.url_fr);
newResult("fr2_10", "Theorem", "Théorème", fractal2.url_en, fractal2.url_fr);
newResult("fr2_11", "Theorem", "Théorème", fractal2.url_en, fractal2.url_fr);
newResult("fr2_12", "Theorem", "Théorème", fractal2.url_en, fractal2.url_fr,
	  "Collage","Collage");
newResult("fr2_13", "Proposition", "Proposition", fractal2.url_en,
	  fractal2.url_fr);
newResult("fr2_14", "Definition", "Définition", fractal2.url_en,
	  fractal2.url_fr);
newResult("fr2_15", "Proposition", "Proposition", fractal2.url_en,
	  fractal2.url_fr);
newResult("fr2_16", "Definition", "Définition", fractal2.url_en,
	  fractal2.url_fr);
newResult("fr2_17", "Definition", "Définition", fractal2.url_en,
	  fractal2.url_fr);
newResult("fr2_18", "Theorem", "Théorème", fractal2.url_en, fractal2.url_fr);
newResult("fr2_19", "Definition", "Définition", fractal2.url_en,
	  fractal2.url_fr);
newResult("fr2_20", "Proposition", "Proposition", fractal2.url_en,
	  fractal2.url_fr);
newResult("fr2_21", "Theorem", "Théorème", fractal2.url_en, fractal2.url_fr,
	  "Collage","Collage");

result = 0;
chapter = "D";
newResult("fr3_1", "Definition", "Définition", fractal3.url_en,
	  fractal3.url_fr);
newResult("fr3_2", "Theorem", "Théorème", fractal3.url_en, fractal3.url_fr);
newResult("fr3_3", "Proposition", "Proposition", fractal3.url_en,
	  fractal3.url_fr);
newResult("fr3_4", "Definition", "Définition", fractal3.url_en,
	  fractal3.url_fr);
newResult("fr3_5", "Proposition", "Proposition", fractal3.url_en,
	  fractal3.url_fr);
newResult("fr3_6", "Proposition", "Proposition", fractal3.url_en,
	  fractal3.url_fr);
newResult("fr3_7", "Definition", "Définition", fractal3.url_en,
	  fractal3.url_fr);
newResult("fr3_8", "Proposition", "Proposition", fractal3.url_en,
	  fractal3.url_fr);
newResult("fr3_9", "Proposition", "Proposition", fractal3.url_en,
	  fractal3.url_fr);
newResult("fr3_10", "Proposition", "Proposition", fractal3.url_en,
	  fractal3.url_fr);
newResult("fr3_11", "Proposition", "Proposition", fractal3.url_en,
	  fractal3.url_fr);
newResult("fr3_12", "Definition", "Définition", fractal3.url_en,
	  fractal3.url_fr);
newResult("fr3_13", "Proposition", "Proposition", fractal3.url_en,
	  fractal3.url_fr);
newResult("fr3_14", "Proposition", "Proposition", fractal3.url_en,
	  fractal3.url_fr);
newResult("fr3_15", "Definition", "Définition", fractal3.url_en,
	  fractal3.url_fr);
newResult("fr3_16", "Proposition", "Proposition", fractal3.url_en,
	  fractal3.url_fr);
newResult("fr3_17", "Proposition", "Proposition", fractal3.url_en,
	  fractal3.url_fr);
newResult("fr3_18", "Definition", "Définition", fractal3.url_en,
	  fractal3.url_fr);
newResult("fr3_19", "Proposition", "Proposition", fractal3.url_en,
	  fractal3.url_fr);
newResult("fr3_20", "Proposition", "Proposition", fractal3.url_en,
	  fractal3.url_fr);
newResult("fr3_21", "Definition", "Définition", fractal3.url_en,
	  fractal3.url_fr);
newResult("fr3_22", "Definition", "Définition", fractal3.url_en,
	  fractal3.url_fr);
newResult("fr3_23", "Theorem", "Théorème", fractal3.url_en, fractal3.url_fr);

result = 0;
chapter = "E";
newResult("fr4A_1", "Definition", "Définition", fractal4A.url_en,
	  fractal4A.url_fr);
newResult("fr4A_37", "Example", "Exemple", fractal4A.url_en,
	  fractal4A.url_fr);
newResult("fr4A_2", "Theorem", "Théorème", fractal4A.url_en, fractal4A.url_fr,
	  "Uniformization Theorem", "Théorème d'uniformisation");
newResult("fr4A_38", "Remark", "Remarque", fractal4A.url_en,
	  fractal4A.url_fr);
newResult("fr4A_3", "Definition", "Définition", fractal4A.url_en,
	  fractal4A.url_fr);
newResult("fr4A_4", "Theorem", "Théorème", fractal4A.url_en, fractal4A.url_fr,
	  "Arzela-Ascoli", "Arzela-Ascoli");
newResult("fr4A_5", "Theorem", "Théorème", fractal4A.url_en, fractal4A.url_fr,
	  "Montel", "Montel");
newResult("fr4A_6", "Theorem", "Théorème", fractal4A.url_en, fractal4A.url_fr,
	  "Montel", "Montel");
newResult("fr4A_7", "Theorem", "Théorème", fractal4A.url_en, fractal4A.url_fr,
	  "Schwarz", "Schwarz");
newResult("fr4A_38", "Theorem", "Théorème", fractal4A.url_en, fractal4A.url_fr,
	  "Carathéodory", "Carathéodory");
newResult("fr4A_8", "Definition", "Définition", fractal4A.url_en,
	  fractal4A.url_fr);
newResult("fr4A_9", "Theorem", "Théorème", fractal4A.url_en, fractal4A.url_fr);
newResult("fr4A_10", "Lemma", "Lemme", fractal4A.url_en, fractal4A.url_fr);
newResult("fr4A_11", "Proposition", "Proposition", fractal4A.url_en,
	  fractal4A.url_fr);
newResult("fr4A_12", "Definition", "Définition", fractal4A.url_en,
	  fractal4A.url_fr);
newResult("fr4A_13", "Definition", "Définition", fractal4A.url_en,
	  fractal4A.url_fr);
newResult("fr4A_14", "Proposition", "Proposition", fractal4A.url_en,
	  fractal4A.url_fr);
newResult("fr4A_15", "Proposition", "Proposition", fractal4A.url_en,
	  fractal4A.url_fr);
newResult("fr4A_16", "Proposition", "Proposition", fractal4A.url_en,
	  fractal4A.url_fr);
newResult("fr4A_17", "Proposition", "Proposition", fractal4A.url_en,
	  fractal4A.url_fr);
newResult("fr4A_18", "Proposition", "Proposition", fractal4A.url_en,
	  fractal4A.url_fr);
newResult("fr4A_19", "Proposition", "Proposition", fractal4A.url_en,
	  fractal4A.url_fr);
newResult("fr4A_20", "Proposition", "Proposition", fractal4A.url_en,
	  fractal4A.url_fr);
newResult("fr4A_21", "Proposition", "Proposition", fractal4A.url_en,
	  fractal4A.url_fr);
newResult("fr4A_22", "Definition", "Définition", fractal4A.url_en,
	  fractal4A.url_fr);
newResult("fr4A_23", "Definition", "Définition", fractal4A.url_en,
	  fractal4A.url_fr);
newResult("fr4A_24", "Proposition", "Proposition", fractal4A.url_en,
	  fractal4A.url_fr);
newResult("fr4A_25", "Proposition", "Proposition", fractal4A.url_en,
	  fractal4A.url_fr);
newResult("fr4A_26", "Proposition", "Proposition", fractal4A.url_en,
	  fractal4A.url_fr);
newResult("fr4A_27", "Proposition", "Proposition", fractal4A.url_en,
	  fractal4A.url_fr);
newResult("fr4A_28", "Proposition", "Proposition", fractal4A.url_en,
	  fractal4A.url_fr);
newResult("fr4A_29", "Proposition", "Proposition", fractal4A.url_en,
	  fractal4A.url_fr);
newResult("fr4A_30", "Definition", "Définition", fractal4A.url_en,
	  fractal4A.url_fr);
newResult("fr4A_31", "Proposition", "Proposition", fractal4A.url_en,
	  fractal4A.url_fr);
newResult("fr4A_32", "Definition", "Définition", fractal4A.url_en,
	  fractal4A.url_fr);
newResult("fr4A_33", "Proposition", "Proposition", fractal4A.url_en,
	  fractal4A.url_fr);
newResult("fr4A_34", "Proposition", "Proposition", fractal4A.url_en,
	  fractal4A.url_fr);
newResult("fr4A_35", "Proposition", "Proposition", fractal4A.url_en,
	  fractal4A.url_fr);
newResult("fr4A_36", "Proposition", "Proposition", fractal4A.url_en,
	  fractal4A.url_fr);

result = 0;
chapter = "F";
newResult("fr4B_1", "Theorem", "Théorème", fractal4B.url_en, fractal4B.url_fr);
newResult("fr4B_2", "Theorem", "Théorème", fractal4B.url_en, fractal4B.url_fr,
	  "Flower Theorem", "Théorème des fleurs");
newResult("fr4B_3", "Proposition", "Proposition", fractal4B.url_en,
	  fractal4B.url_fr);
newResult("fr4B_4", "Proposition", "Proposition", fractal4B.url_en,
	  fractal4B.url_fr);
newResult("fr4B_5", "Theorem", "Théorème", fractal4B.url_en, fractal4B.url_fr);
newResult("fr4B_6", "Corollary", "Corollaire", fractal4B.url_en,
	  fractal4B.url_fr);
newResult("fr4B_7", "Theorem", "Théorème", fractal4B.url_en, fractal4B.url_fr,
	  "Sullivan", "Sullivan");
newResult("fr4B_8", "Theorem", "Théorème", fractal4B.url_en, fractal4B.url_fr,
	  "Shishikura", "Shishikura");
newResult("fr4B_9", "Definition", "Définition", fractal4B.url_en,
	  fractal4B.url_fr);
newResult("fr4B_10", "Theorem", "Théorème", fractal4B.url_en, fractal4B.url_fr);
newResult("fr4B_11", "Theorem", "Théorème", fractal4B.url_en, fractal4B.url_fr,
	  "Sullivan", "Sullivan");
newResult("fr4B_12", "Proposition", "Proposition", fractal4B.url_en,
	  fractal4B.url_fr, "Fatou", "Fatou");
newResult("fr4B_13", "Corollary", "Corollaire", fractal4B.url_en,
	  fractal4B.url_fr);
newResult("fr4B_14", "Proposition", "Proposition", fractal4B.url_en,
	  fractal4B.url_fr);
newResult("fr4B_15", "Proposition", "Proposition", fractal4B.url_en,
	  fractal4B.url_fr);
newResult("fr4B_31", "Example", "Exemple", fractal4B.url_en,
	  fractal4B.url_fr);
newResult("fr4B_32", "Example", "Exemple", fractal4B.url_en,
	  fractal4B.url_fr);
newResult("fr4B_33", "Example", "Exemple", fractal4B.url_en,
	  fractal4B.url_fr);
newResult("fr4B_16", "Definition", "Définition", fractal4B.url_en,
	  fractal4B.url_fr);
newResult("fr4B_17", "Proposition", "Proposition", fractal4B.url_en,
	  fractal4B.url_fr);
newResult("fr4B_18", "Definition", "Définition", fractal4B.url_en,
	  fractal4B.url_fr);
newResult("fr4B_19", "Proposition", "Proposition", fractal4B.url_en,
	  fractal4B.url_fr);
newResult("fr4B_20", "Proposition", "Proposition", fractal4B.url_en,
	  fractal4B.url_fr);
newResult("fr4B_30", "Definition", "Définition", fractal4B.url_en,
	  fractal4B.url_fr);
newResult("fr4B_35", "Proposition", "Proposition", fractal4B.url_en,
	  fractal4B.url_fr);
newResult("fr4B_36", "Proposition", "Proposition", fractal4B.url_en,
	  fractal4B.url_fr);
newResult("fr4B_21", "Proposition", "Proposition", fractal4B.url_en,
	  fractal4B.url_fr);
newResult("fr4B_22", "Proposition", "Proposition", fractal4B.url_en,
	  fractal4B.url_fr);
newResult("fr4B_23", "Proposition", "Proposition", fractal4B.url_en,
	  fractal4B.url_fr);
newResult("fr4B_25", "Definition", "Définition", fractal4B.url_en,
	  fractal4B.url_fr);
newResult("fr4B_24", "Proposition", "Proposition", fractal4B.url_en,
	  fractal4B.url_fr);
newResult("fr4B_26", "Proposition", "Proposition", fractal4B.url_en,
	  fractal4B.url_fr);
newResult("fr4B_27", "Definition", "Définition", fractal4B.url_en,
	  fractal4B.url_fr);
newResult("fr4B_28", "Proposition", "Proposition", fractal4B.url_en,
	  fractal4B.url_fr);
newResult("fr4B_34", "Example", "Exemple", fractal4B.url_en,
	  fractal4B.url_fr);
newResult("fr4B_29", "Proposition", "Proposition", fractal4B.url_en,
	  fractal4B.url_fr);

result = 0;
chapter = "G";
newResult("fr4C_9", "Proposition", "Proposition", fractal4C.url_en,
	  fractal4C.url_fr);
newResult("fr4C_30", "Corollary", "Corollaire", fractal4C.url_en,
	  fractal4C.url_fr, "Carathéodory", "Carathéodory");
newResult("fr4C_10", "Proposition", "Proposition", fractal4C.url_en,
	  fractal4C.url_fr);
newResult("fr4C_11", "Proposition", "Proposition", fractal4C.url_en,
	  fractal4C.url_fr);
newResult("fr4C_12", "Proposition", "Proposition", fractal4C.url_en,
	  fractal4C.url_fr);
newResult("fr4C_31", "Proposition", "Proposition", fractal4C.url_en,
	  fractal4C.url_fr);
newResult("fr4C_22", "Proposition", "Proposition", fractal4C.url_en,
	  fractal4C.url_fr);
newResult("fr4C_4", "Proposition", "Proposition", fractal4C.url_en,
	  fractal4C.url_fr);
newResult("fr4C_21", "Proposition", "Proposition", fractal4C.url_en,
	  fractal4C.url_fr);
newResult("fr4C_7", "Proposition", "Proposition", fractal4C.url_en,
	  fractal4C.url_fr);
newResult("fr4C_5", "Proposition", "Proposition", fractal4C.url_en,
	  fractal4C.url_fr);
newResult("fr4C_6", "Proposition", "Proposition", fractal4C.url_en,
	  fractal4C.url_fr);
newResult("fr4C_8", "Proposition", "Proposition", fractal4C.url_en,
	  fractal4C.url_fr);
newResult("fr4C_25", "Example", "Exemple", fractal4C.url_en,
	  fractal4C.url_fr);
newResult("fr4C_15", "Definition", "Définition", fractal4C.url_en,
	  fractal4C.url_fr);
newResult("fr4C_27", "Proposition", "Proposition", fractal4C.url_en,
	  fractal4C.url_fr);
newResult("fr4C_26", "Proposition", "Proposition", fractal4C.url_en,
	  fractal4C.url_fr);
newResult("fr4C_13", "Definition", "Définition", fractal4C.url_en,
	  fractal4C.url_fr);
newResult("fr4C_18", "Proposition", "Proposition", fractal4C.url_en,
	  fractal4C.url_fr);
newResult("fr4C_32", "Theorem", "Théorème", fractal4C.url_en,
	  fractal4C.url_fr);
newResult("fr4C_33", "Corollary", "Corollaire", fractal4C.url_en,
	  fractal4C.url_fr);
newResult("fr4C_34", "Corollary", "Corollaire", fractal4C.url_en,
	  fractal4C.url_fr);
newResult("fr4C_14", "Proposition", "Proposition", fractal4C.url_en,
	  fractal4C.url_fr);
newResult("fr4C_1", "Proposition", "Proposition", fractal4C.url_en,
	  fractal4C.url_fr);
newResult("fr4C_2", "Proposition", "Proposition", fractal4C.url_en,
	  fractal4C.url_fr);
newResult("fr4C_23", "Example", "Exemple", fractal4C.url_en,
	  fractal4C.url_fr);
newResult("fr4C_24", "Example", "Exemple", fractal4C.url_en,
	  fractal4C.url_fr);
newResult("fr4C_16", "Proposition", "Proposition", fractal4C.url_en,
	  fractal4C.url_fr);
newResult("fr4C_17", "Proposition", "Proposition", fractal4C.url_en,
	  fractal4C.url_fr);
newResult("fr4C_19", "Theorem", "Théorème", fractal4C.url_en, fractal4C.url_fr);
newResult("fr4C_20", "Corollary", "Corollaire", fractal4C.url_en,
	  fractal4C.url_fr);
newResult("fr4C_3", "Proposition", "Proposition", fractal4C.url_en,
	  fractal4C.url_fr);

result = 0;
chapter = "H";
newResult("fr5_1", "Definition", "Définition", fractal5.url_en,
	  fractal5.url_fr);
newResult("fr5_2", "Theorem", "Théorème", fractal5.url_en, fractal5.url_fr);
newResult("fr5_28", "Conjecture", "Conjecture", fractal5.url_en,
	  fractal5.url_fr);
newResult("fr5_3", "Proposition", "Proposition", fractal5.url_en,
	  fractal5.url_fr);
newResult("fr5_4", "Definition", "Définition", fractal5.url_en,
	  fractal5.url_fr);
newResult("fr5_5", "Proposition", "Proposition", fractal5.url_en,
	  fractal5.url_fr);
newResult("fr5_29", "Conjecture", "Conjecture", fractal5.url_en,
	  fractal5.url_fr);
newResult("fr5_6", "Theorem", "Théorème", fractal5.url_en, fractal5.url_fr);
newResult("fr5_7", "Definition", "Définition", fractal5.url_en,
	  fractal5.url_fr);
newResult("fr5_8", "Proposition", "Proposition", fractal5.url_en,
	  fractal5.url_fr);
newResult("fr5_26", "Example", "Exemple", fractal5.url_en,
	  fractal5.url_fr);
newResult("fr5_27", "Example", "Exemple", fractal5.url_en,
	  fractal5.url_fr);
newResult("fr5_21", "Proposition", "Proposition", fractal5.url_en,
	  fractal5.url_fr);
newResult("fr5_22", "Proposition", "Proposition", fractal5.url_en,
	  fractal5.url_fr);

/******************************************************************
 * Menu structure
 ******************************************************************/

var ROOT = new Array();
var root_nbr = 0;

/* This is a fictive item for the root of the menu only */
var ROOT_item = new item(null, null, null, null, null, null, ROOT,
			 "ROOT", null, "ROOT");

/**/
var welcomeLinks = new Array();
ROOT[root_nbr] = initItem(welcomeMenu, ROOT_item, ROOT, welcomeLinks);
{
    var welcome_nbr = 0;

    var teachLinks = new Array();
    welcomeLinks[welcome_nbr] = initItem
	(teachMenu, ROOT[root_nbr], welcomeLinks, teachLinks);
    {
	var teach_nbr = 0;
	teachLinks[teach_nbr++] = initItem(Mobius, welcomeLinks[welcome_nbr],
					   teachLinks, null);

	var mobiusLinksA = new Array();
	teachLinks[teach_nbr] = initItem(Mbs, welcomeLinks[welcome_nbr],
					   teachLinks, mobiusLinksA);
	{
	    var mobius_nbrA = 0;
	    var mobiusLinksB = new Array();
	    mobiusLinksA[mobius_nbrA] = initItem
		(Mbs_using, teachLinks[teach_nbr], mobiusLinksA, mobiusLinksB);
	    {
		var mobius_nbrB = 0;
		mobiusLinksB[mobius_nbrB++] = initItem
		    (Mbs_quest_prev, mobiusLinksA[mobius_nbrA],
		     mobiusLinksB, null);
		mobiusLinksB[mobius_nbrB++] = initItem
		    (Mbs_assign, mobiusLinksA[mobius_nbrA],
		     mobiusLinksB, null);
		mobiusLinksB[mobius_nbrB++] = initItem
		    (Mbs_policy, mobiusLinksA[mobius_nbrA],
		     mobiusLinksB, null);
		mobiusLinksB[mobius_nbrB++] = initItem
		    (Mbs_adaptive, mobiusLinksA[mobius_nbrA],
		     mobiusLinksB, null);
		mobiusLinksB[mobius_nbrB++] = initItem
		    (Mbs_cloning, mobiusLinksA[mobius_nbrA],
		     mobiusLinksB, null);
		mobiusLinksB[mobius_nbrB++] = initItem
		    (Mbs_proctor, mobiusLinksA[mobius_nbrA],
		     mobiusLinksB, null);
		mobiusLinksB[mobius_nbrB++] = initItem
		    (Mbs_grade_review, mobiusLinksA[mobius_nbrA],
		     mobiusLinksB, null);
		mobiusLinksB[mobius_nbrB++] = initItem
		    (Mbs_grades, mobiusLinksA[mobius_nbrA],
		     mobiusLinksB, null);
		mobiusLinksB[mobius_nbrB++] = initItem
		    (Mbs_management, mobiusLinksA[mobius_nbrA],
		     mobiusLinksB, null);
		mobiusLinksB[mobius_nbrB++] = initItem
		    (Mbs_owner, mobiusLinksA[mobius_nbrA],
		     mobiusLinksB, null);
	    }
	    mobius_nbrA++;
	    var mobiusLinksC = new Array();
	    mobiusLinksA[mobius_nbrA] = initItem
		(Mbs_using_BS, teachLinks[teach_nbr], mobiusLinksA,
		 mobiusLinksC);
	    {
		var mobius_nbrC = 0;
		mobiusLinksC[mobius_nbrC++] = initItem
		    (Mbs_link_class, mobiusLinksA[mobius_nbrA],
		     mobiusLinksC, null);
		mobiusLinksC[mobius_nbrC++] = initItem
		    (Mbs_BS_module, mobiusLinksA[mobius_nbrA],
		     mobiusLinksC, null);
		mobiusLinksC[mobius_nbrC++] = initItem
		    (Mbs_link_assign, mobiusLinksA[mobius_nbrA],
		     mobiusLinksC, null);
		mobiusLinksC[mobius_nbrC++] = initItem
		    (Mbs_link_gradebook, mobiusLinksA[mobius_nbrA],
		     mobiusLinksC, null);
		mobiusLinksC[mobius_nbrC++] = initItem
		    (Mbs_brightspace, mobiusLinksA[mobius_nbrA],
		     mobiusLinksC, null);
	    }
	    mobius_nbrA++;
	    var mobiusLinksD = new Array();
	    mobiusLinksA[mobius_nbrA] = initItem
		(Mbs_content, teachLinks[teach_nbr], mobiusLinksA,
		 mobiusLinksD);
	    {
		var mobius_nbrD = 0;
		mobiusLinksD[mobius_nbrD++] = initItem
		    (Mbs_structure, mobiusLinksA[mobius_nbrA],
		     mobiusLinksD, null);
		var mobiusLinksE = new Array();
		mobiusLinksD[mobius_nbrD] = initItem
		    (Mbs_quest_creat, mobiusLinksA[mobius_nbrA],
		     mobiusLinksD, mobiusLinksE);
		{
		    var mobius_nbrE = 0;
		    mobiusLinksE[mobius_nbrE++] = initItem
			(Mbs_maple_graded, mobiusLinksD[mobius_nbrD],
			 mobiusLinksE, null);
		    mobiusLinksE[mobius_nbrE++] = initItem
			(Mbs_algo, mobiusLinksD[mobius_nbrD],
			 mobiusLinksE, null);
		    mobiusLinksE[mobius_nbrE++] = initItem
			(Mbs_algo_maple, mobiusLinksD[mobius_nbrD],
			 mobiusLinksE, null);
		    mobiusLinksE[mobius_nbrE++] = initItem
			(Mbs_math_app, mobiusLinksD[mobius_nbrD],
			 mobiusLinksE, null);
		}
	    }
	}
	teach_nbr++;

	teachLinks[teach_nbr++] = initItem
	    (LectureNotes, welcomeLinks[welcome_nbr], teachLinks, null);
    }
    welcome_nbr++;
    
    var mathLinks = new Array();
    welcomeLinks[welcome_nbr] = initItem(mathMenu, ROOT[root_nbr],
					   welcomeLinks, mathLinks);
    {
	var math_nbr = 0;
	mathLinks[math_nbr++] = initItem
	    (math_impact, welcomeLinks[welcome_nbr], mathLinks, null);

	var applyLinks = new Array();
	mathLinks[math_nbr] = initItem
	    (math_chaos, welcomeLinks[welcome_nbr], mathLinks, applyLinks);
	{
	    var apply_nbr = 0;
	    applyLinks[apply_nbr++]
		= initItem(fractal0, mathLinks[math_nbr], applyLinks, null); 
	    applyLinks[apply_nbr++]
		= initItem(fractal1, mathLinks[math_nbr], applyLinks, null); 
	    applyLinks[apply_nbr++]
		= initItem(fractal2, mathLinks[math_nbr], applyLinks, null); 
	    applyLinks[apply_nbr++]
		= initItem(fractal3, mathLinks[math_nbr], applyLinks, null); 
	    applyLinks[apply_nbr++]
		= initItem(fractal4A, mathLinks[math_nbr], applyLinks, null); 
	    applyLinks[apply_nbr++]
		= initItem(fractal4B, mathLinks[math_nbr], applyLinks, null); 
	    applyLinks[apply_nbr++]
		= initItem(fractal4C, mathLinks[math_nbr], applyLinks, null); 
	    applyLinks[apply_nbr++]
		= initItem(fractal5, mathLinks[math_nbr], applyLinks, null); 
	}
	math_nbr++;

	var matlabLinks = new Array();
	mathLinks[math_nbr] = initItem
	    (matlab, welcomeLinks[welcome_nbr], mathLinks, matlabLinks);
	{
	    var matlab_nbr = 0;
	    matlabLinks[matlab_nbr++]
		= initItem(matlabAlg, mathLinks[math_nbr], matlabLinks, null); 
	    matlabLinks[matlab_nbr++]
		= initItem(matlabPlot, mathLinks[math_nbr], matlabLinks, null); 
	    matlabLinks[matlab_nbr++]
		= initItem(matlabFunct, mathLinks[math_nbr], matlabLinks, null);
	    matlabLinks[matlab_nbr++]
		= initItem(matlabComp, mathLinks[math_nbr], matlabLinks, null); 
	    matlabLinks[matlab_nbr++]
		= initItem(matlabProgr, mathLinks[math_nbr], matlabLinks,
			   null); 
	}
	math_nbr++;
	    
	var mapleLinks = new Array();
	mathLinks[math_nbr] = initItem
	    (maple, welcomeLinks[welcome_nbr], mathLinks, mapleLinks);
	{
	    var maple_nbr = 0;
	    mapleLinks[maple_nbr++]
		= initItem(lin_alg, mathLinks[math_nbr], mapleLinks, null); 
	    mapleLinks[maple_nbr++]
		= initItem(der_int, mathLinks[math_nbr], mapleLinks, null); 
	    mapleLinks[maple_nbr++]
		= initItem(solv_equ, mathLinks[math_nbr], mapleLinks, null); 
	    mapleLinks[maple_nbr++]
		= initItem(data_sets, mathLinks[math_nbr], mapleLinks, null); 
	    mapleLinks[maple_nbr++]
		= initItem(ODE_O1, mathLinks[math_nbr], mapleLinks, null);
	    mapleLinks[maple_nbr++]
		= initItem(ODE_O2_const_coeff, mathLinks[math_nbr], mapleLinks,
			   null); 
	    mapleLinks[maple_nbr++]
		= initItem(ODE_O2_var_coeff, mathLinks[math_nbr], mapleLinks,
			   null);
	    mapleLinks[maple_nbr++]
		= initItem(ODE_lin_systems, mathLinks[math_nbr], mapleLinks,
			   null); 
	    mapleLinks[maple_nbr++]
		= initItem(ODE_nonlin_systems, mathLinks[math_nbr], mapleLinks,
			   null); 
	    mapleLinks[maple_nbr++]
		= initItem(Laplace_transf, mathLinks[math_nbr], mapleLinks,
			   null); 
	    mapleLinks[maple_nbr++]
		= initItem(Fourier_series, mathLinks[math_nbr], mapleLinks,
			   null); 
	    mapleLinks[maple_nbr++]
		= initItem(PDE, mathLinks[math_nbr], mapleLinks, null); 
	    mapleLinks[maple_nbr++]
		= initItem(Complex_anal, mathLinks[math_nbr], mapleLinks, null);
	    mapleLinks[maple_nbr++]
		= initItem(Maple_programs, mathLinks[math_nbr], mapleLinks,
			   null);
	    mapleLinks[maple_nbr++]
		= initItem(math_app, mathLinks[math_nbr], mapleLinks, null);
	}
	math_nbr++;
    }
    welcome_nbr++;

    welcomeLinks[welcome_nbr++] = initItem(researchMenu, ROOT[root_nbr],
					   welcomeLinks, null);
}
root_nbr++

/**/
ROOT[root_nbr++] = initItem(MSdept, ROOT_item, ROOT, null);

/**/
var planLinks = new Array();
ROOT[root_nbr] = initItem(plan, ROOT_item, ROOT, planLinks);
{
    var plan_nbr = 0;
    planLinks[plan_nbr] = initItem
	(index_websites, ROOT[root_nbr], planLinks, null);
}
root_nbr++
