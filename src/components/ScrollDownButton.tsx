import Icon from '@/components/icons/Icon';

export default function ScrollDownButton({ target = 'scroll' }: { target?: string }) {
    return (
        <a href={`#${target}`} className="mil-bg-m-1 mil-a-1" aria-label="Scroll to the next section">
            <Icon name="arrow-down" />
        </a>
    );
}
