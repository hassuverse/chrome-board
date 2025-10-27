import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { ProjectsService } from './projects/projects.service';

async function seed() {
  const app = await NestFactory.createApplicationContext(AppModule);
  const projectsService = app.get(ProjectsService);

  try {
    const existingProjects = await projectsService.findAll();
    
    if (existingProjects.length === 0) {
      console.log('Seeding initial projects...');
      
      await projectsService.create({
        name: 'Work',
        color: '#3b82f6',
        taskCount: 0
      });
      
      await projectsService.create({
        name: 'Personal',
        color: '#10b981',
        taskCount: 0
      });
      
      await projectsService.create({
        name: 'Learning',
        color: '#f59e0b',
        taskCount: 0
      });
      
      console.log('✅ Seeding completed successfully!');
    } else {
      console.log('Projects already exist, skipping seed.');
    }
  } catch (error) {
    console.error('Error during seeding:', error);
  }

  await app.close();
}

seed();
