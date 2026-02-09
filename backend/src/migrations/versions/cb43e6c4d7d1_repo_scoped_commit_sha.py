"""repo_scoped_commit_sha

Revision ID: cb43e6c4d7d1
Revises: 9d91b30a4c8a
Create Date: 2026-02-09 00:00:00.000000

The database in existing local/dev environments already references this revision.
This compatibility migration is intentionally a no-op so Alembic can resolve
the revision graph consistently across environments.
"""

from typing import Sequence, Union


revision: str = "cb43e6c4d7d1"
down_revision: Union[str, Sequence[str], None] = "9d91b30a4c8a"
branch_labels: Union[str, Sequence[str], None] = None
depends_on: Union[str, Sequence[str], None] = None


def upgrade() -> None:
    pass


def downgrade() -> None:
    pass

