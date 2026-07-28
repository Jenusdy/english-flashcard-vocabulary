const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

// Helper helper function to parse CSV rows simply
function parseCSVLine(line) {
  const result = [];
  let current = '';
  let inQuotes = false;
  for (let i = 0; i < line.length; i++) {
    const char = line[i];
    if (char === '"') {
      inQuotes = !inQuotes;
    } else if (char === ',' && !inQuotes) {
      result.push(current.trim());
      current = '';
    } else {
      current += char;
    }
  }
  result.push(current.trim());
  return result;
}

exports.getAll = async (req, res) => {
  try {
    const { category, difficulty, partOfSpeech, mastered, favorite, search } = req.query;
    const where = {};

    if (category) where.category = category;
    if (difficulty) where.difficulty = difficulty;
    if (partOfSpeech) where.partOfSpeech = partOfSpeech;
    if (mastered !== undefined) where.mastered = mastered === 'true';
    if (favorite !== undefined) where.favorite = favorite === 'true';
    if (search) {
      where.OR = [
        { word: { contains: search } },
        { meaning: { contains: search } }
      ];
    }

    const vocabs = await prisma.vocabulary.findMany({
      where,
      orderBy: { id: 'desc' }
    });
    res.json(vocabs);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.getOne = async (req, res) => {
  try {
    const vocab = await prisma.vocabulary.findUnique({
      where: { id: parseInt(req.params.id) }
    });
    if (!vocab) return res.status(404).json({ error: 'Vocabulary not found' });
    res.json(vocab);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.create = async (req, res) => {
  try {
    const {
      word, meaning, partOfSpeech, v1, v2, v3,
      pronunciation, sentence, sentenceTranslation,
      difficulty, category
    } = req.body;

    if (!word || !meaning || !partOfSpeech) {
      return res.status(400).json({ error: 'Word, meaning, and partOfSpeech are required.' });
    }

    const vocab = await prisma.vocabulary.create({
      data: {
        word, meaning, partOfSpeech,
        v1: v1 || null,
        v2: v2 || null,
        v3: v3 || null,
        pronunciation: pronunciation || null,
        sentence: sentence || null,
        sentenceTranslation: sentenceTranslation || null,
        difficulty: difficulty || 'Easy',
        category: category || 'Daily Conversation'
      }
    });
    res.status(201).json(vocab);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.update = async (req, res) => {
  try {
    const id = parseInt(req.params.id);
    const updated = await prisma.vocabulary.update({
      where: { id },
      data: req.body
    });
    res.json(updated);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.delete = async (req, res) => {
  try {
    const id = parseInt(req.params.id);
    await prisma.vocabulary.delete({ where: { id } });
    res.json({ message: 'Deleted successfully' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.getRandomPractice = async (req, res) => {
  try {
    const limit = parseInt(req.query.limit) || 10;
    const category = req.query.category;
    const difficulty = req.query.difficulty;
    const mode = req.query.mode; // 'wrong_review', 'all', 'favorites'

    const where = {};
    if (category) where.category = category;
    if (difficulty) where.difficulty = difficulty;
    if (mode === 'wrong_review') {
      where.timesPracticed = { gt: 0 };
      where.timesCorrect = { lt: prisma.vocabulary.fields.timesPracticed }; // wrong answers exist
    } else if (mode === 'favorites') {
      where.favorite = true;
    }

    const list = await prisma.vocabulary.findMany({ where });
    if (list.length === 0) {
      return res.json([]);
    }

    // Shuffle the list
    const shuffled = list.sort(() => 0.5 - Math.random()).slice(0, limit);

    // If Multiple Choice mode, attach options
    const allWords = list.map(v => v.word);
    const result = shuffled.map(item => {
      if (mode === 'multiple_choice' || true) {
        // Collect 3 random wrong words + 1 correct word
        const wrongOptions = allWords
          .filter(w => w.toLowerCase() !== item.word.toLowerCase())
          .sort(() => 0.5 - Math.random())
          .slice(0, 3);
        const options = [...wrongOptions, item.word].sort(() => 0.5 - Math.random());
        return { ...item, options };
      }
      return item;
    });

    res.json(result);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.submitAnswer = async (req, res) => {
  try {
    const { id, correct } = req.body;
    const vocab = await prisma.vocabulary.findUnique({ where: { id: parseInt(id) } });
    if (!vocab) return res.status(404).json({ error: 'Vocabulary item not found' });

    // Update vocabulary practice count
    const nextTimesPracticed = vocab.timesPracticed + 1;
    const nextTimesCorrect = vocab.timesCorrect + (correct ? 1 : 0);
    const mastered = nextTimesCorrect >= 3; // mastered if guessed correctly 3 times

    await prisma.vocabulary.update({
      where: { id: vocab.id },
      data: {
        timesPracticed: nextTimesPracticed,
        timesCorrect: nextTimesCorrect,
        mastered
      }
    });

    // Update session statistics
    let stats = await prisma.statistics.findUnique({ where: { id: 1 } });
    if (!stats) {
      stats = await prisma.statistics.create({
        data: {
          id: 1,
          wordsLearned: 0,
          correctAnswers: 0,
          wrongAnswers: 0,
          currentStreak: 0,
          longestStreak: 0
        }
      });
    }

    let nextStreak = stats.currentStreak;
    let nextLongestStreak = stats.longestStreak;
    let correctInc = 0;
    let wrongInc = 0;

    if (correct) {
      nextStreak += 1;
      if (nextStreak > nextLongestStreak) {
        nextLongestStreak = nextStreak;
      }
      correctInc = 1;
    } else {
      nextStreak = 0;
      wrongInc = 1;
    }

    // Recalculate total unique words learned (timesPracticed > 0)
    const wordsLearnedCount = await prisma.vocabulary.count({
      where: { timesPracticed: { gt: 0 } }
    });

    const updatedStats = await prisma.statistics.update({
      where: { id: 1 },
      data: {
        wordsLearned: wordsLearnedCount,
        correctAnswers: stats.correctAnswers + correctInc,
        wrongAnswers: stats.wrongAnswers + wrongInc,
        currentStreak: nextStreak,
        longestStreak: nextLongestStreak
      }
    });

    res.json(updatedStats);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.getStatistics = async (req, res) => {
  try {
    let stats = await prisma.statistics.findUnique({ where: { id: 1 } });
    if (!stats) {
      stats = await prisma.statistics.create({
        data: {
          id: 1,
          wordsLearned: 0,
          correctAnswers: 0,
          wrongAnswers: 0,
          currentStreak: 0,
          longestStreak: 0
        }
      });
    }

    // Category progress metrics
    const categories = ["Daily Conversation", "Food", "Travel", "Business", "Technology", "Academic", "IELTS", "TOEFL"];
    const progressByCategory = [];

    for (const cat of categories) {
      const total = await prisma.vocabulary.count({ where: { category: cat } });
      const mastered = await prisma.vocabulary.count({ where: { category: cat, mastered: true } });
      progressByCategory.push({ category: cat, total, mastered });
    }

    const totalWords = await prisma.vocabulary.count();
    const masteredWords = await prisma.vocabulary.count({ where: { mastered: true } });

    res.json({
      stats,
      progressByCategory,
      totalWords,
      masteredWords
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.resetStatistics = async (req, res) => {
  try {
    await prisma.vocabulary.updateMany({
      data: {
        timesPracticed: 0,
        timesCorrect: 0,
        mastered: false
      }
    });

    const stats = await prisma.statistics.update({
      where: { id: 1 },
      data: {
        wordsLearned: 0,
        correctAnswers: 0,
        wrongAnswers: 0,
        currentStreak: 0,
        longestStreak: 0
      }
    });
    res.json(stats);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.getFavorites = async (req, res) => {
  try {
    const list = await prisma.vocabulary.findMany({ where: { favorite: true } });
    res.json(list);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.toggleFavorite = async (req, res) => {
  try {
    const { id } = req.body;
    const vocab = await prisma.vocabulary.findUnique({ where: { id: parseInt(id) } });
    if (!vocab) return res.status(404).json({ error: 'Vocabulary not found' });

    const updated = await prisma.vocabulary.update({
      where: { id: vocab.id },
      data: { favorite: !vocab.favorite }
    });
    res.json(updated);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.exportCSV = async (req, res) => {
  try {
    const list = await prisma.vocabulary.findMany();
    let csv = 'word,meaning,partOfSpeech,v1,v2,v3,pronunciation,sentence,sentenceTranslation,difficulty,category\n';
    
    for (const v of list) {
      const row = [
        v.word,
        v.meaning,
        v.partOfSpeech,
        v.v1 || '',
        v.v2 || '',
        v.v3 || '',
        v.pronunciation || '',
        v.sentence || '',
        v.sentenceTranslation || '',
        v.difficulty,
        v.category
      ].map(val => `"${val.replace(/"/g, '""')}"`).join(',');
      csv += row + '\n';
    }

    res.setHeader('Content-Type', 'text/csv');
    res.setHeader('Content-Disposition', 'attachment; filename=vocabulary.csv');
    res.status(200).send(csv);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.importCSV = async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ error: 'No file uploaded' });
    }

    const csvData = req.file.buffer.toString('utf8');
    const lines = csvData.split(/\r?\n/).filter(line => line.trim() !== '');
    if (lines.length <= 1) {
      return res.status(400).json({ error: 'CSV file is empty or missing data rows' });
    }

    // Skip header line
    let importCount = 0;
    for (let i = 1; i < lines.length; i++) {
      const row = parseCSVLine(lines[i]);
      if (row.length < 3 || !row[0] || !row[1] || !row[2]) continue;

      const [word, meaning, partOfSpeech, v1, v2, v3, pronunciation, sentence, sentenceTranslation, difficulty, category] = row;
      
      await prisma.vocabulary.create({
        data: {
          word,
          meaning,
          partOfSpeech,
          v1: v1 || null,
          v2: v2 || null,
          v3: v3 || null,
          pronunciation: pronunciation || null,
          sentence: sentence || null,
          sentenceTranslation: sentenceTranslation || null,
          difficulty: difficulty || 'Easy',
          category: category || 'Daily Conversation'
        }
      });
      importCount++;
    }

    res.json({ message: `Successfully imported ${importCount} vocabulary items!` });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
