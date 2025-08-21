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

    componentDidCatch(error: Error, errorInfo: React.ErrorInfo): void {
        console.log({ error, errorInfo })
    }

    rencder() {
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