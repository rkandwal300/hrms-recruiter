import { Button } from './ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';

interface LoginPageProps {
  onLogin: () => void;
}

export function LoginPage({ onLogin }: LoginPageProps) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center p-4">
      <Card className="w-full max-w-md">
        <CardHeader className="text-center space-y-4">
          <div className="mx-auto w-16 h-16 bg-blue-600 rounded-lg flex items-center justify-center">
            <svg className="w-8 h-8 text-white" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z" clipRule="evenodd" />
            </svg>
          </div>
          <div>
            <CardTitle className="text-2xl">HRMS Recruiter Portal</CardTitle>
            <CardDescription>Access your recruitment dashboard</CardDescription>
          </div>
        </CardHeader>
        <CardContent>
          <Button 
            onClick={onLogin}
            className="w-full bg-blue-600 hover:bg-blue-700"
            size="lg"
          >
            Sign In
          </Button>
          <p className="text-center text-sm text-muted-foreground mt-4">
            Use your corporate credentials to access the system
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
