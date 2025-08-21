import * as React from 'react';
import { ReactNode } from 'react';
import * as Sentry from '@sentry/react';

interface State {
    hasError: boolean;
}

interface ErrorBoundaryProps {
    children: ReactNode;
}

class ErrorBoundary extends React.Component<ErrorBoundaryProps, State> {
    constructor(props: ErrorBoundaryProps) {
        super(props);
        this.state = { hasError: false };
    }

    static getDerivedStateFromError(error: Error): State {
        return { hasError: true }
    }

    componentDidCatch(error: Error, errorInfo: React.ErrorInfo) {
        Sentry.captureException(error, { extra: { ...errorInfo } });
    }

    render() {
        if (this.state.hasError) {
            return (
                <div>
                    <h2>Oops, threr is an error!</h2>
                    <button>Try again?</button>
                </div>
            );
        }

        return this.props.children;
    }
}

export default ErrorBoundary;