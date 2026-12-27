export const profile = {
  name: "Vibhanshu Singh",
  role: "Clinical Bioinformatician",
  location: "Bengaluru, India",
  email: "vibhanshusingh260@gmail.com",
  github: "https://github.com/Vibhanshusingh-001",
  linkedin: "https://www.linkedin.com/in/vibhanshu-singh-084313251/", 
  cv: "public/Vibhanshu_Singh_Nov_2026.pdf", 
  headline: "",
};

export const navigation = [
  ["About", "#about"],
  ["Expertise", "#expertise"],
  ["Experience", "#experience"],
  ["Research", "#research"],
  ["Projects", "#projects"],
  ["Contact", "#contact"],
];

export const expertise = [
  
];

export const skillGroups = [
  {
    title: "Clinical genomics",
    items: ["Somatic variant calling", "Germline variant calling", "CNV / CNA analysis", "Structural variant detection", "Fusion detection", "MSI and TMB", "Allelic burden", "PGx analysis", "ACMG/AMP classification", "Clinical QC"],
  },
  {
    title: "Pipelines & bioinformatics",
    items: ["DRAGEN", "GATK", "BWA", "STAR", "Nextflow", "Snakemake", "samtools", "bcftools", "pysam", "IGV", "CNVkit", "ExomeDepth", "BEDTools", "Picard", "MultiQC",],
  },
  {
    title: "Annotation & reference resources",
    items: ["VEP", "ANNOVAR", "ClinVar", "COSMIC", "gnomAD", "dbSNP", "Ensembl", "UCSC Genome Browser"],
  },
  {
    title: "Programming & engineering",
    items: ["Python", "R", "Bash", "Perl", "Flask", "FastAPI", "JavaScript", "HTML / CSS", "MySQL", "Git / GitHub", "REST APIs"],
  },
  {
    title: "Data, cloud & infrastructure",
    items: ["Pandas", "NumPy", "Scikit-learn", "Matplotlib", "Plotly", "Streamlit", "AWS S3", "GCP", "Linux", "Docker", "HPC"],
  },
];

export const experience = [
  {
    period: "Aug 2025 — Present",
    role: "Clinical Bioinformatician I",
    organization: "4baseCare",
    location: "Bengaluru, India",
    intro:
      "Contributing to clinical genomics workflows and internal software that support precision oncology testing.",
    points: [
      "Developed a pre-analysis FASTQ quality assessment workflow covering gzip integrity, paired-read count concordance, read orientation, duplicate estimates, Q30/Q40, sequencing depth, and data volume.",
      "Built a Python and Flask genomics dashboard and automated API-driven retrieval and curation of more than 500 protein-domain datasets.",
      "Contributed to Tumor Mutational Burden (iTMB) graph generation and visualization for clinical genomic reports.",
      "Performed analytical validation activities, including Limit of Detection (LoD) validation and concordance analysis.",
      "Processed more than 1,000 clinical samples across end-to-end NGS workflows, from raw FASTQ data to clinical reporting.",
      "Supported somatic and germline variant interpretation in collaboration with molecular biologists, clinicians, and genome analysts.",
    ],
  },
  {
    period: "May 2025 — Jul 2025",
    role: "Clinical Bioinformatician Intern",
    organization: "4baseCare",
    location: "Bengaluru, India",
    intro:
      "Supported the development and operational validation of NGS analysis workflows for clinical diagnostic applications.",
    points: [
      "Developed and optimized workflows using DRAGEN and GATK best practices.",
      "Built automation to reduce manual intervention in routine clinical operations.",
      "Supported pipeline validation, root-cause troubleshooting, and reporting activities across sample types.",
    ],
  },
];

export const research = [
  {
    category: "Single-cell transcriptomics",
    title: "Single-Cell RNA-seq Analysis of Kidney Metabolic Alterations in Type 1 Diabetes",
    description:
      "Analysed human kidney single-cell RNA-seq data to explore cell-type-specific transcriptional and metabolic changes associated with Type 1 Diabetes. The workflow included batch correction, cell annotation, differential expression, and pathway enrichment.",
    methods: ["Seurat", "Scanpy", "Harmony", "CellTypist", "MAST", "Reactome"],
  },
  {
    category: "Cancer & machine learning",
    title: "Machine-learning analysis of cervical cancer expression profiles",
    description:
      "Analysed cervical cancer microarray data to identify differentially expressed genes and explored machine-learning approaches for cancer classification and candidate biomarker discovery.",
    methods: ["RMA", "Limma", "GEOquery", "Random Forest", "glmnet", "Caret"],
  },
  {
    category: "Metagenomics",
    title: "MetaOmicsML: gut microbiome analysis in colorectal cancer",
    description:
      "Developed a shotgun metagenomics workflow combining host-read removal, taxonomic profiling, microbial abundance estimation, and machine-learning analysis of microbial signatures associated with colorectal cancer.",
    methods: ["Kraken2", "Bracken", "Bowtie2", "fastp", "Scikit-learn", "SHAP"],
  },
  {
    category: "Epigenomics",
    title: "ChIP-seq analysis for epigenomic profiling",
    description:
      "Analysed ChIP-seq data to investigate transcription-factor binding and epigenetic patterns, including peak identification and downstream genomic annotation.",
    methods: ["MACS2", "HOMER", "deepTools", "BEDTools", "IGV"],
  },
  {
    category: "Host–pathogen transcriptomics",
    title: "Comparative RNA-seq analysis of HIV and monkeypox infection",
    description:
      "Performed comparative RNA-seq analysis covering quality control, alignment, gene quantification, differential expression, functional enrichment, protein-interaction networks, and drug–gene interaction analysis.",
    methods: ["HISAT2", "FeatureCounts", "DESeq2", "STRING", "Cytoscape", "DGIdb"],
  },
];

export const projects = [
  {
    number: "01",
    type: "Machine learning · Antimicrobial resistance",
    title: "Predicting antimicrobial resistance in E. coli",
    description:
      "Explored machine-learning and deep-learning models for antimicrobial resistance prediction using whole-genome sequencing data and SNP profiles. Compared sequence representations and classification approaches, with feature selection and cross-validation.",
    stack: ["Python", "Scikit-learn", "TensorFlow / Keras", "SVM", "Random Forest"],
  },
  {
    number: "02",
    type: "Metagenomics · Viral discovery",
    title: "Viral and bacteriophage identification pipeline",
    description:
      "Designed an end-to-end metagenomic workflow for viral and bacteriophage discovery, spanning read QC, host-read removal, de novo assembly, viral sequence identification, and genome quality assessment.",
    stack: ["fastp", "SPAdes", "geNomad", "CheckV", "VIBRANT", "VirSorter2"],
  },
  {
    number: "03",
    type: "Comparative genomics · AMR",
    title: "Pan-genome and resistome analysis of Acinetobacter baumannii",
    description:
      "Investigated antibiotic-resistance characteristics through genome quality assessment, assembly, annotation, pan-genome analysis, resistome profiling, and exploration of resistance-gene patterns.",
    stack: ["NCBI", "Unicycler", "CARD", "ResFinder", "Python", "R"],
  },
  {
    number: "04",
    type: "Cancer genomics · Transcriptomics",
    title: "Differential expression in cervical cancer",
    description:
      "Combined differential gene-expression analysis with machine-learning classification to explore expression patterns and potential biomarker candidates in cervical cancer microarray data.",
    stack: ["R", "Limma", "Affy", "GEOquery", "Random Forest", "glmnet"],
  },
  {
    number: "05",
    type: "Clinical software · Data visualization",
    title: "Genomics visualization and protein-domain data",
    description:
      "Developed a Python/Flask-based dashboard and programmatic data-retrieval workflow to curate and present protein-domain information for genomic interpretation workflows.",
    stack: ["Python", "Flask", "REST APIs", "Data visualization"],
  },
];

export const education = [
  {
    degree: "M.Tech. in Computational Biology",
    institution: "Pondicherry University",
    place: "Puducherry, India",
    period: "2023 — 2025",
  },
  {
    degree: "B.Tech. in Biotechnology",
    institution: "Sardar Vallabhbhai Patel University of Agriculture & Technology",
    place: "Uttar Pradesh, India",
    period: "2019 — 2023",
  },
];

export const certifications = [
  "Python for Genomic Data Science — Johns Hopkins University",
  "Bioinformatics for Biologists: Analysing and Interpreting Genomics Datasets — Wellcome Sanger Institute",
  "Mastering Nextflow — Dr.Omics Labs",
  "End-to-End Viral & Bacteriophage Bioinformatics Pipeline Development — TattvaOmics AI",
  "NGS Data Analysis and Machine Learning-Based Modelling — TattvaOmics AI",
  "Next-Generation Sequencing — BCD Analytics Hub",
];

export const events = [
  "National Symposium on Recent Trends in Structural Bioinformatics and Computational Biology — Pondicherry University, 2025",
  "AI and Machine Learning: Next Generation Tools for Health and Healthcare — Pondicherry University, 2024",
  "International Conference on Bioinformatics in Health and Food Security — Pondicherry University, 2024",
  "Two-Day Workshop on Next Generation Sequencing — Pondicherry University, 2023",
];
