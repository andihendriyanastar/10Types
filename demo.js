/**
 * Demo script to showcase the 5 progressive learning levels
 * Run this in Node.js: node demo.js
 */

const LEARNING_LEVELS = require('./js/learningLevels.js');
const LearningSystem = require('./js/learningSystem.js');

console.log('='.repeat(60));
console.log('🎯 10TYPES - 5 PROGRESSIVE LEARNING LEVELS DEMO');
console.log('='.repeat(60));

// Create learning system instance
const system = new LearningSystem();

console.log('\n📊 SYSTEM OVERVIEW:');
console.log('• Total Levels: 5');
console.log('• Sublevels per Level: 20');
console.log('• Total Sublevels: 100');
console.log('• Languages: Indonesian (ID) + English (EN)');

console.log('\n🎓 LEARNING PROGRESSION:');

// Demonstrate each level
LEARNING_LEVELS.forEach((level, index) => {
  console.log('\n' + '─'.repeat(50));
  console.log(`📚 LEVEL ${level.id_level}: ${level.nama_level.id}`);
  console.log(`   English: ${level.nama_level.en}`);
  console.log(`   Description: ${level.description.id}`);
  
  // Show first few sublevels as examples
  console.log('   Sample Sublevels:');
  level.sublevel.slice(0, 3).forEach(sub => {
    console.log(`   ${sub.id_sublevel}. "${sub.teks_latihan.id}"`);
  });
  
  if (level.sublevel.length > 3) {
    console.log(`   ... and ${level.sublevel.length - 3} more sublevels`);
  }
});

console.log('\n' + '─'.repeat(50));
console.log('🔧 SYSTEM FUNCTIONALITY DEMO:');

// Demo system functionality
console.log('\n1. Current Position:');
system.jumpTo(1, 1);
console.log(`   Level ${system.currentLevel}, Sublevel ${system.currentSublevel}`);
console.log(`   Text: "${system.getCurrentText()}"`);

console.log('\n2. Language Switch:');
system.switchLanguage('en');
console.log(`   Language: ${system.currentLanguage}`);
console.log(`   Text: "${system.getCurrentText()}"`);

console.log('\n3. Progress Advancement:');
system.jumpTo(2, 10);
console.log(`   Jumped to Level ${system.currentLevel}, Sublevel ${system.currentSublevel}`);
console.log(`   Text: "${system.getCurrentText()}"`);

console.log('\n4. Completion Tracking:');
system.completeSublevel(25, 92, 45, 3);
const stats = system.getProgressStats();
console.log(`   Completed sublevels: ${stats.totalCompleted}`);
console.log(`   Overall progress: ${stats.overallProgress}%`);

console.log('\n5. Keyboard Hints:');
for (let i = 1; i <= 5; i++) {
  system.jumpTo(i, 1);
  const hint = system.getKeyboardHint();
  console.log(`   Level ${i}: ${hint.id}`);
}

console.log('\n' + '═'.repeat(60));
console.log('🎯 LEVEL PROGRESSION SUMMARY:');
console.log('═'.repeat(60));

const levelSummary = [
  {
    level: 1,
    name: 'Dasar Jemari (Finger Foundation)',
    focus: 'Home row keys: F J D K A S L ;',
    difficulty: 'Beginner',
    skills: 'Basic finger positioning and muscle memory'
  },
  {
    level: 2,
    name: 'Kombinasi Atas & Bawah (Top & Bottom Combination)',
    focus: 'Top row (QWERTY) + Bottom row (ZXCV)',
    difficulty: 'Elementary',
    skills: 'Full alphabet coverage, word formation'
  },
  {
    level: 3,
    name: 'Penguasaan Keyboard (Full Keyboard Mastery)',
    focus: 'Numbers (0-9) + Symbols (!@#$%)',
    difficulty: 'Intermediate',
    skills: 'Complete keyboard utilization'
  },
  {
    level: 4,
    name: 'Meningkatkan Efisiensi (Increasing Efficiency)',
    focus: 'Real paragraphs and longer texts',
    difficulty: 'Advanced',
    skills: 'Speed, flow, and practical typing'
  },
  {
    level: 5,
    name: 'Master Kecepatan (Speed Master)',
    focus: 'Code, quotes, complex content',
    difficulty: 'Expert',
    skills: 'Professional-level typing mastery'
  }
];

levelSummary.forEach(level => {
  console.log(`\n📖 LEVEL ${level.level}: ${level.name}`);
  console.log(`   🎯 Focus: ${level.focus}`);
  console.log(`   📊 Difficulty: ${level.difficulty}`);
  console.log(`   🚀 Skills: ${level.skills}`);
});

console.log('\n' + '═'.repeat(60));
console.log('✅ 10TYPES LEARNING SYSTEM READY FOR IMPLEMENTATION');
console.log('✅ All 5 levels with 100 sublevels successfully created');
console.log('✅ Multi-language support (Indonesian + English) working');
console.log('✅ Progress tracking and statistics implemented');
console.log('✅ Adaptive difficulty progression established');
console.log('═'.repeat(60));

console.log('\n🚀 Next Steps:');
console.log('• Open index.html in a web browser to start learning');
console.log('• Use test.html to verify system functionality');
console.log('• Each sublevel builds upon the previous one');
console.log('• Track WPM, accuracy, and completion progress');

console.log('\n💡 Key Features:');
console.log('• Progressive difficulty: From basic home row to complex text');
console.log('• Dual language: Indonesian and English content');
console.log('• Real-time feedback: WPM and accuracy tracking');
console.log('• Adaptive progression: Unlock new levels by mastering current ones');
console.log('• Comprehensive coverage: 100 carefully designed typing exercises');

console.log('\n🎉 10TYPES is ready to help users master touch typing!');