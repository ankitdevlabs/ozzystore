import fire

from ozzy_store.bootstrap.console import CliCommand


class Command:
    def __init__(self):
        self.webapi = CliCommand()


def main():
    """Trigger function for fire command line interface"""
    fire.Fire(Command)


if __name__ == "__main__":
    main()
