import { PrismaClient } from "@prisma/client";
const prisma = new PrismaClient();

async function main() {
  // Clean existing data
  await prisma.asset.deleteMany();
  await prisma.slide.deleteMany();
  await prisma.lesson.deleteMany();

  console.log("🧹 Cleaned existing data");

  // Create lesson
  const lesson = await prisma.lesson.create({
    data: {
      title: "Unlearn Old Patterns",
      description:
        "Learn about healthy eating habits and breaking old patterns",
    },
  });

  // Create "Did You Know" slide
  const didYouKnowSlide = await prisma.slide.create({
    data: {
      lessonId: lesson.id,
      type: "didyouknow",
      order: 1,
      subTitle: "Distractions=No No!",
      payload: {
        cause: "Eating with distractions",
        effect: "Higher rates of healthy food refusal",
        fact: "One study found that kids were twice as likely to become picky eaters when they ate with distractions",
        source: "Journal of Applied Developmental Psychology",
        sourceLink: "https://example.com",
      },
      nextSlideHint: "What are considered distractions?",
    },
  });

  // Create "Flashcard" slide
  const flashcardSlide = await prisma.slide.create({
    data: {
      lessonId: lesson.id,
      type: "flashcard",
      order: 2,
      subTitle: "No Distractions 101",
      payload: {
        question: "What Qualifies as Distractions?",
        answer: "Toys and screens? Obvious distraction. But so are: ",
        examples: [
          '"Open your mouth! Here comes an aeroplane woooool!"',
          "\"Look there's a bird!\", as the bite goes in <child name>'s mouth.",
          '"I\'m closing my eyes. Let me see who comes to take a bite: you or the cat!"',
        ],
      },
      nextSlideHint: "What can I talk about instead?",
    },
  });

  // Create assets for the slides
  await prisma.asset.create({
    data: {
      slideId: didYouKnowSlide.id,
      url: "https://ibb.co/zt568vg",
      role: "cover",
      altText: "Children eating with distractions illustration",
    },
  });

  await prisma.asset.create({
    data: {
      slideId: flashcardSlide.id,
      url: "https://ibb.co/qM1XWfTZ",
      role: "cover",
      altText: "Child sitting at table illustration",
    },
  });
  console.log("Seeding completed");
}

main()
  .catch((e) => {
    console.error("❌ Error seeding database:", e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
