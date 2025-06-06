import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import Header from "@/components/header";
import Home from "@/pages/home";
import Categories from "@/pages/categories";
import GrammarTimes from "@/pages/grammar-times";
import Exercise from "@/pages/exercise";
import Responses from "@/pages/responses";
import Courses from "@/pages/courses";
import CourseTopics from "@/pages/course-topics";
import TopicPractice from "@/pages/topic-practice";
import NotFound from "@/pages/not-found";

function Router() {
  return (
    <div className="min-h-screen bg-slate-50">
      <Header />
      <main className="pt-16">
        <Switch>
          <Route path="/" component={Home} />
          <Route path="/categories" component={Categories} />
          <Route path="/grammar-times" component={GrammarTimes} />
          <Route path="/exercise/:tense" component={Exercise} />
          <Route path="/respuestas" component={Responses} />
          <Route path="/courses" component={Courses} />
          <Route path="/course/:courseId/topics" component={CourseTopics} />
          <Route path="/course/:courseId/topic/:topicId/practice" component={TopicPractice} />
          <Route component={NotFound} />
        </Switch>
      </main>
    </div>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Router />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
